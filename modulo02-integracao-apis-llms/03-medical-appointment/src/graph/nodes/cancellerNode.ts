import { AppointmentService } from '../../services/appointmentService.ts';
import type { GraphState } from '../graph.ts';
import { z } from 'zod/v3';

const CancelRequiredFieldsSchema = z.object({
  professionalId: z.number({ required_error: 'Professional ID is required for cancelling an appointment' }),
  datetime: z.string({ required_error: 'Datetime is required for cancelling an appointment' }),
  patientName: z.string({ required_error: 'Patient name is required for cancelling an appointment' }),
});

export function createCancellerNode(appointmentService: AppointmentService) {
  return async (state: GraphState): Promise<Partial<GraphState>> => {
    console.log(`❌ Cancelling appointment...`);

    try {
      const validation = CancelRequiredFieldsSchema.safeParse(state);
      if (!validation.success) {
        const errorMessages = validation.error.errors.map(err => err.message).join('; ');
        console.log(`❌ Validation failed: ${errorMessages}`);

        return {
          ...state,
          actionSuccess: false,
          actionError: errorMessages,
        };
      }

      appointmentService.cancelAppointment(
        validation.data.professionalId,
        validation.data.patientName,
        new Date(validation.data.datetime)
      );

      return {
        ...state,
        actionSuccess: true,
      };
    } catch (error) {
      console.log(`❌ Cancellation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return {
        ...state,
        actionSuccess: false,
        actionError: error instanceof Error ? error.message : 'Cancellation failed',
      };
    }
  };
}
