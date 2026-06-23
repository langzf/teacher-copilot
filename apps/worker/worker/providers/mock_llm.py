class MockLlmProvider:
    """Deterministic provider for the first local vertical slice."""

    def segment_lesson(self, lesson_id: str, transcript: str) -> list[dict[str, object]]:
        return [
            {
                "id": "evt_demo_001",
                "lesson_id": lesson_id,
                "event_type": "explanation",
                "summary": transcript[:160],
                "concept_ids": ["math.quadratic.discriminant"],
                "confidence": 0.78,
            }
        ]

    def generate_evidence(
        self,
        lesson_id: str,
        events: list[dict[str, object]],
    ) -> list[dict[str, object]]:
        return [
            {
                "id": "ev_demo_001",
                "lesson_id": lesson_id,
                "source_type": "transcript",
                "lesson_event_id": events[0]["id"],
                "concept_ids": ["math.quadratic.discriminant"],
                "summary": "A student question indicates the concept should be reviewed.",
                "evidence_strength": "medium",
            }
        ]

    def generate_support_needs(
        self,
        lesson_id: str,
        evidence: list[dict[str, object]],
    ) -> list[dict[str, object]]:
        return [
            {
                "id": "need_demo_001",
                "lesson_id": lesson_id,
                "scope": "class_group",
                "concept_id": "math.quadratic.discriminant",
                "support_type": "concept_explanation",
                "evidence_ids": [evidence[0]["id"]],
                "display_text": "Current evidence suggests this concept may benefit from review.",
            }
        ]

    def generate_teaching_actions(
        self,
        lesson_id: str,
        support_needs: list[dict[str, object]],
    ) -> list[dict[str, object]]:
        return [
            {
                "id": "act_demo_001",
                "lesson_id": lesson_id,
                "action_type": "new_example",
                "concept_id": support_needs[0]["concept_id"],
                "title": "Add a visual example",
                "suggested_content": "Review the discriminant with one visual example.",
                "evidence_ids": support_needs[0]["evidence_ids"],
            }
        ]
