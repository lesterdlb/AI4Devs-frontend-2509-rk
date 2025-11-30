import axios from 'axios';
import type {
	InterviewFlowResponse,
	CandidateInPosition,
	UpdateCandidateStageResponse,
} from '../types/position';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3010';

const validatePositiveInteger = (value: unknown, fieldName: string): number => {
	const num = Number(value);
	if (!Number.isInteger(num) || num <= 0) {
		throw new Error(`Invalid ${fieldName}: must be a positive integer`);
	}
	return num;
};

const sanitizeErrorMessage = (error: unknown): string => {
	if (axios.isAxiosError(error)) {
		const status = error.response?.status;

		switch (status) {
			case 400:
				return 'Invalid request. Please check your input.';
			case 401:
				return 'You are not authorized to perform this action.';
			case 403:
				return 'Access denied.';
			case 404:
				return 'The requested resource was not found.';
			case 500:
			case 502:
			case 503:
				return 'Server error. Please try again later.';
			default:
				return 'An unexpected error occurred. Please try again.';
		}
	}
	return 'Network error. Please check your connection.';
};

export const getInterviewFlow = async (positionId: number): Promise<InterviewFlowResponse> => {
	try {
		const validatedId = validatePositiveInteger(positionId, 'Position ID');

		const response = await axios.get<InterviewFlowResponse>(
			`${API_BASE_URL}/position/${validatedId}/interviewFlow`
		);
		return response.data;
	} catch (error) {
		const message = sanitizeErrorMessage(error);
		console.error('Failed to fetch interview flow:', error);
		throw new Error(message);
	}
};

export const getCandidatesByPosition = async (
	positionId: number
): Promise<CandidateInPosition[]> => {
	try {
		const validatedId = validatePositiveInteger(positionId, 'Position ID');

		const response = await axios.get<CandidateInPosition[]>(
			`${API_BASE_URL}/position/${validatedId}/candidates`
		);
		return response.data;
	} catch (error) {
		const message = sanitizeErrorMessage(error);
		console.error('Failed to fetch candidates:', error);
		throw new Error(message);
	}
};

export const updateCandidateStage = async (
	candidateId: number,
	applicationId: number,
	currentInterviewStep: number
): Promise<UpdateCandidateStageResponse> => {
	try {
		const validatedCandidateId = validatePositiveInteger(candidateId, 'Candidate ID');
		const validatedApplicationId = validatePositiveInteger(applicationId, 'Application ID');
		const validatedStepId = validatePositiveInteger(currentInterviewStep, 'Interview Step ID');

		const response = await axios.put<UpdateCandidateStageResponse>(
			`${API_BASE_URL}/candidates/${validatedCandidateId}`,
			{
				applicationId: validatedApplicationId,
				currentInterviewStep: validatedStepId,
			}
		);
		return response.data;
	} catch (error) {
		const message = sanitizeErrorMessage(error);
		console.error('Failed to update candidate stage:', error);
		throw new Error(message);
	}
};
