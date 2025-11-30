export const KANBAN_COLUMN = {
	MIN_HEIGHT: '400px',
	MAX_HEIGHT: '70vh',
} as const;

export const DRAG_SENSOR = {
	POINTER_ACTIVATION_DISTANCE: 8,
	TOUCH_DELAY: 200,
	TOUCH_TOLERANCE: 5,
} as const;

export const SCORE_THRESHOLDS = {
	HIGH: 8,
	MEDIUM: 6,
	MIN: 0,
	MAX: 10,
} as const;

export const CANDIDATE_CARD = {
	DRAGGING_OPACITY: 0.5,
	CURSOR_GRAB: 'grab',
	CURSOR_GRABBING: 'grabbing',
} as const;
