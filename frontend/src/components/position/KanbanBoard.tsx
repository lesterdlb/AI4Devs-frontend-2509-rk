import React, { useMemo } from 'react';
import { Row, Col } from 'react-bootstrap';
import { InterviewStep, CandidateInPosition } from '../../types/position';
import KanbanColumn from './KanbanColumn';

interface KanbanBoardProps {
	interviewSteps: InterviewStep[];
	candidates: CandidateInPosition[];
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ interviewSteps, candidates }) => {
	const sortedSteps = useMemo(
		() => [...interviewSteps].sort((a, b) => a.orderIndex - b.orderIndex),
		[interviewSteps]
	);

	const candidatesByStage = useMemo(() => {
		const stageMap = new Map<string, CandidateInPosition[]>();

		sortedSteps.forEach(step => {
			stageMap.set(step.name, []);
		});

		candidates.forEach(candidate => {
			const stageCandidates = stageMap.get(candidate.currentInterviewStep);
			if (stageCandidates) {
				stageCandidates.push(candidate);
			}
		});

		return stageMap;
	}, [candidates, sortedSteps]);

	const getCandidatesForStage = (stageName: string): CandidateInPosition[] => {
		return candidatesByStage.get(stageName) || [];
	};

	return (
		<Row className='g-3'>
			{sortedSteps.map(step => (
				<Col key={step.id} xs={12} md={6} lg={4} xl={3}>
					<KanbanColumn
						stageId={step.id}
						stageName={step.name}
						candidates={getCandidatesForStage(step.name)}
					/>
				</Col>
			))}
		</Row>
	);
};

export default KanbanBoard;
