import axios from 'axios';
import { PositionInterviewFlow, CandidateInPosition } from '../types/position';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3010';

export const getInterviewFlow = async (positionId: number): Promise<PositionInterviewFlow> => {
	try {
		const response = await axios.get(`${API_BASE_URL}/position/${positionId}/interviewflow`);
		return response.data.interviewFlow;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(error.response?.data?.message || 'Failed to fetch interview flow');
		}
		throw new Error('Failed to fetch interview flow');
	}
};

export const getCandidatesByPosition = async (
	positionId: number
): Promise<CandidateInPosition[]> => {
	try {
		const response = await axios.get(`${API_BASE_URL}/position/${positionId}/candidates`);
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(error.response?.data?.message || 'Failed to fetch candidates');
		}
		throw new Error('Failed to fetch candidates');
	}
};

export const updateCandidateStage = async (
	candidateId: number,
	applicationId: number,
	stageId: number
): Promise<{ message: string; data: any }> => {
	try {
		const response = await axios.put(`${API_BASE_URL}/candidates/${candidateId}`, {
			applicationId,
			currentInterviewStep: stageId,
		});
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(error.response?.data?.message || 'Failed to update candidate stage');
		}
		throw new Error('Failed to update candidate stage');
	}
};
