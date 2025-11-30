export interface Position {
	id: number;
	title: string;
	manager: string;
	deadline: string;
	status: 'Abierto' | 'Contratado' | 'Cerrado' | 'Borrador';
}

export interface InterviewStep {
	id: number;
	interviewFlowId: number;
	interviewTypeId: number;
	name: string;
	orderIndex: number;
}

export interface InterviewFlow {
	id: number;
	description: string;
	interviewSteps: InterviewStep[];
}

export interface PositionInterviewFlow {
	positionName: string;
	interviewFlow: InterviewFlow;
}

export interface InterviewFlowResponse {
	interviewFlow: PositionInterviewFlow;
}

export interface CandidateInPosition {
	fullName: string;
	currentInterviewStep: string;
	averageScore: number;
	id: number;
	applicationId: number;
}

export interface UpdateCandidateStageResponse {
	message: string;
	data: {
		id: number;
		positionId: number;
		candidateId: number;
		applicationDate: string;
		currentInterviewStep: number;
		notes: string | null;
		interviews: unknown[];
	};
}

export type DragId = string | number;

export const isDragIdNumber = (id: DragId): id is number => {
	return typeof id === 'number';
};

export const toDragIdNumber = (id: DragId): number => {
	if (isDragIdNumber(id)) return id;

	const num = Number(id);
	if (isNaN(num)) {
		throw new Error(`Invalid drag ID: ${id}`);
	}
	return num;
};
