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

export interface CandidateInPosition {
	fullName: string;
	currentInterviewStep: string;
	averageScore: number;
	id: number;
	applicationId: number;
}
