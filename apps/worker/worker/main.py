import json

from worker.pipeline.stages import run_mock_pipeline


def main() -> None:
    result = run_mock_pipeline(
        lesson_id="lesson_demo",
        transcript="Teacher explains discriminant. Student asks how root count changes.",
    )
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
