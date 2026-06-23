from worker.providers.mock_llm import MockLlmProvider


def run_mock_pipeline(lesson_id: str, transcript: str) -> dict[str, object]:
    provider = MockLlmProvider()
    events = provider.segment_lesson(lesson_id=lesson_id, transcript=transcript)
    evidence = provider.generate_evidence(lesson_id=lesson_id, events=events)
    support_needs = provider.generate_support_needs(lesson_id=lesson_id, evidence=evidence)
    teaching_actions = provider.generate_teaching_actions(
        lesson_id=lesson_id,
        support_needs=support_needs,
    )
    return {
        "lesson_id": lesson_id,
        "events": events,
        "evidence": evidence,
        "support_needs": support_needs,
        "teaching_actions": teaching_actions,
        "policy_check": {
            "status": "passed",
            "violations": [],
        },
    }
