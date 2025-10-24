import { CodeBlock } from "@/components/CodeBlock";
import { Section } from "@/components/Section";
import { TableOfContents } from "@/components/TableOfContents";

export default function Home() {
  const toc = [
    { id: "overview", title: "System Blueprint Overview" },
    { id: "architecture", title: "Automation Flow & Services" },
    { id: "module-guide", title: "Module-by-Module Instructions" },
    { id: "code-snippets", title: "Key Implementation Snippets" },
    { id: "prompting", title: "Prompt Templates" },
    { id: "config", title: "Configuration Template" },
    { id: "deployment", title: "Deployment & Operations" },
    { id: "error-handling", title: "Error Handling & Resilience" },
    { id: "testing", title: "Verification Plan" },
    { id: "scalability", title: "Scalability Roadmap" },
  ];

  const orchestrators = [
    {
      title: "Self-hosted (Docker + Airflow)",
      steps: [
        "Package workers in Docker images (watcher, transcription, clipper, editor, uploader).",
        "Use Airflow DAG to orchestrate: sensor -> tasks -> success/failure callbacks.",
        "Persist state in Postgres/Redis; mount shared volume (e.g., /data/pipeline).",
      ],
    },
    {
      title: "n8n / Pipedream",
      steps: [
        "Configure trigger node for storage/RSS events.",
        "Split workflow into reusable subflows (transcribe, clip, upload).",
        "Invoke Python microservices via HTTP nodes or queue workers on AWS Lambda.",
      ],
    },
    {
      title: "Serverless (AWS Step Functions)",
      steps: [
        "S3 event triggers Step Function; state machine coordinates Lambda tasks.",
        "Use ECS Fargate for heavy jobs (Whisper GPU) invoked from the state machine.",
        "Store metadata in DynamoDB; publish SNS alerts for monitoring.",
      ],
    },
  ];

  const moduleSections = [
    {
      title: "1. Ingestion & Trigger",
      points: [
        "Connect to monitored source (S3 bucket prefix, Google Drive folder, or RSS fetcher).",
        "Implement a deduplication store (Redis set or DynamoDB table) keyed by episode GUID/hash.",
        "Expose manual trigger via CLI (`pipeline trigger --episode <id>`) and dry-run flag for tests.",
        "Normalize media into mezzanine format (MP4 H.264 + AAC, 1080x1920 or 1920x1080 as needed).",
      ],
    },
    {
      title: "2. Transcription & Enrichment",
      points: [
        "Run Whisper large-v3 (GPU) or hosted API; store `.json` and `.srt` artifacts.",
        "Perform text normalization (sentence casing, remove disfluencies, unify speaker labels).",
        "Generate word-level timings for subtitle sync; persist to `transcript_words.json`.",
        "Compute acoustic features via `librosa` for pitch, energy, pause density, laughter detection.",
      ],
    },
    {
      title: "3. Highlight Detection",
      points: [
        "Slide a 30-90s window, aggregate transcript embeddings (OpenAI text-embedding-3-large).",
        "Combine linguistic signals (keywords, sentiment shifts) with acoustic metrics using gradient boosted model.",
        "Score windows via `engagement_score = 0.55*linguistic + 0.3*acoustic + 0.15*novelty`.",
        "Apply non-max suppression to avoid overlapping picks; enforce sentence boundary trims.",
      ],
    },
    {
      title: "4. Clip Assembly",
      points: [
        "Extend clip start/end to nearest punctuation or <=500 ms breathing pause using timestamps.",
        "Apply audio fades, optional branded intro/outro via FFmpeg complex filters.",
        "Generate vertical (9:16) or square versions by reframing with `ffmpeg` `scale` + `crop` filters.",
        "Output master clip + metadata JSON (`clip_id`, start/end, transcript fragment, scores).",
      ],
    },
    {
      title: "5. Subtitle Rendering",
      points: [
        "Chunk transcript into <=2-line captions (~10 words); align to clip timestamps.",
        "Render via FFmpeg `drawtext` with stroke and shadow; fallback to AutoSub if FFmpeg fails.",
        "Validate reading speed (<=18 cps) and reposition if speaker faces block text (vision heuristic optional).",
        "Archive `.mp4` with burned subtitles plus `.json` describing style + offsets.",
      ],
    },
    {
      title: "6. Caption & Metadata Generation",
      points: [
        "Pass clip transcript + tags into GPT caption prompt (temperature 0.7).",
        "Store returned caption, hashtags, suggested title, and pinned comment template.",
        "Sanitize hashtags (max 30 chars, remove spaces) and dedupe by lowercase.",
        "Provide manual override UI (Airtable/Google Sheet) allowing edits before publish.",
      ],
    },
    {
      title: "7. Thumbnail Automation",
      points: [
        "Extract candidate frames using face detection + emotion score (e.g., `deepface`).",
        "Select highest energy frame; render overlay text via Pillow with drop-shadow.",
        "Fallback: generate template with brand colors + short caption snippet.",
        "Upload thumbnail to storage and reference path for uploader module.",
      ],
    },
    {
      title: "8. Publishing & Scheduling",
      points: [
        "Queue clips into scheduler; ensure at least two top clips per calendar day.",
        "Use YouTube Data API with OAuth 2.0 Service Account / refresh token stored in Secret Manager.",
        "Schedule publish times (cron) respecting platform local timezone; update log sheet upon success.",
        "Post pinned engagement comment immediately after upload; verify status via API polling.",
      ],
    },
    {
      title: "9. Observability & Storage",
      points: [
        "Centralize logs in Google Cloud Logging or Loki; ship structured JSON from every module.",
        "Persist run metadata (`run_id`, episode_id, clip_ids, status) in Firestore or Postgres.",
        "Expose lightweight dashboard (Next.js + Supabase or Grafana) summarizing daily queue and errors.",
        "Send alerts via Slack webhook + email on failure with deep links to traces.",
      ],
    },
    {
      title: "10. Security & Secrets",
      points: [
        "Inject API keys via environment variables (Vault, AWS Secrets Manager) scoped to service role.",
        "Encrypt at rest: use S3 bucket SSE-KMS or Drive with restricted sharing; rotate credentials quarterly.",
        "Adhere to GDPR: support deletion requests, purge raw transcripts after retention window.",
        "Implement principle of least privilege for service accounts accessing YouTube uploads.",
      ],
    },
  ];

  return (
    <div className="bg-slate-50 text-slate-900">
      <div className="relative isolate min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-slate-200/60 to-transparent blur-3xl" />
        <main className="mx-auto flex max-w-6xl gap-12 px-6 pb-16 pt-12 lg:px-12">
          <TableOfContents items={toc} />
          <div className="flex-1 space-y-16 pb-24">
            <section className="rounded-3xl border border-slate-200 bg-white/80 p-10 shadow-xl backdrop-blur">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Autonomous Podcast Clip Factory
              </span>
              <h1 className="mt-6 text-4xl font-bold text-slate-900">
                End-to-end automation system for long-form podcast clipping,
                editing, and scheduled publishing.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-slate-600">
                This blueprint delivers a production-grade, modular pipeline
                that detects new podcast episodes, finds viral-ready moments,
                renders polished vertical clips with burned subtitles, generates
                metadata, schedules uploads, posts engagement hooks, and feeds a
                live operations dashboard - hands-free once configured.
              </p>
              <div className="mt-8 grid gap-4 text-sm text-slate-600 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-900/90 p-5 text-slate-100 shadow-lg">
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Daily Throughput
                  </p>
                  <p className="mt-2 text-2xl font-semibold">2 clips / day</p>
                  <p className="mt-3 text-xs text-slate-300">
                    Automatically queued from freshest episodes, with fallback
                    backlog logic to maintain cadence.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow">
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Hands-Free Operation
                  </p>
                  <p className="mt-2 text-xl font-semibold">Zero-click after setup</p>
                  <p className="mt-3 text-xs text-slate-500">
                    Orchestrated workers monitor sources, process media, and
                    publish using rotating engagement hooks.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow">
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Observability
                  </p>
                  <p className="mt-2 text-xl font-semibold">Live dashboard</p>
                  <p className="mt-3 text-xs text-slate-500">
                    Firehose of structured logs, Google Sheet reports, and
                    Slack/email alerts on degradation.
                  </p>
                </div>
              </div>
            </section>

            <Section
              id="overview"
              title="System Blueprint Overview"
              description="High-level vision, guiding principles, and core subsystems."
            >
              <ul className="space-y-2">
                <li>
                  <strong className="text-slate-900">Objectives:</strong> ingest
                  any long-form source, surface entertaining &lt;60 s clips,
                  auto-edit, subtitle, and publish on a fixed schedule with
                  compelling metadata and monitoring.
                </li>
                <li>
                  <strong className="text-slate-900">Design pillars:</strong>{" "}
                  modular services, stateless workers with durable event queue,
                  auditable artefacts, configurable ML thresholds, and security-first
                  key management.
                </li>
                <li>
                  <strong className="text-slate-900">Processing tiers:</strong>{" "}
                  {"ingestion (watchers) -> intelligence (transcribe + score) -> post-production (edit + subtitle + thumbnail) -> distribution (upload + comment) -> observability (logging + dashboard)."}
                </li>
                <li>
                  <strong className="text-slate-900">Swap friendly:</strong>{" "}
                  replace modules (e.g., Whisper {"<->"} Descript, local GPU {"<->"} cloud)
                  via clean contracts defined in metadata JSON and message bus topics.
                </li>
              </ul>
            </Section>

            <Section
              id="architecture"
              title="Automation Flow & Services"
              description="Textual block diagram covering orchestration, compute, data stores, and APIs."
            >
              <CodeBlock title="Architecture Sequence">
                {`[Watcher Service]
  |- Detect new episode (S3 Put / Drive change / RSS update)
  |- Publish event -> message bus (e.g., SQS topic: episode.ingested)

[Preprocessor Worker]
  |- Fetch media -> normalize -> store /media/<episode_id>/master.mp4
  |- Emit event episode.ready_for_transcription

[Transcription GPU Worker]
  |- Run Whisper -> produce segments.json + words.json + vtt
  |- Persist features (pitch, energy, pauses, laughter) to features.parquet
  |- Emit episode.transcribed

[Highlight Scoring Service]
  |- Generate embeddings + run engagement model
  |- Write ranked_candidates.json + clip selections metadata
  |- Emit episode.clips_selected

[Video Editor Service]
  |- Cut master file into clips/<clip_id>.mp4
  |- Render intro/outro, burns subtitles, attach audio fades
  |- Save subtitles_burned.mp4 + artifacts (srt, audit json)
  |- Emit clip.ready_for_metadata

[Metadata Generator]
  |- Call GPT caption prompt -> produce caption, hashtags, title suggestion, comment hook
  |- Generate thumbnail via Pillow/Canva API
  |- Emit clip.ready_for_publish

[Scheduler + Uploader]
  |- Load config (publish windows, quotas)
  |- Call YouTube Data API upload -> set title/description/tags/thumbnail
  |- Schedule visibility (publishAt) + post pinned comment
  |- Emit clip.published with videoId + commentId

[Observability]
  |- Stream logs to Cloud Logging / Loki
  |- Append record to Google Sheet + Firestore
  |- Notify Slack/email on errors (retry orchestration if needed)`}
              </CodeBlock>
              <p>
                Each module consumes/produces events using a lightweight message
                broker (SQS, Pub/Sub, or Redis Streams). Artefacts land in a
                structured bucket hierarchy: `media/`, `transcripts/`,
                `clips/`, `thumbnails/`, `metadata/`. A small Postgres/Firestore
                database keeps run records, schedules, and manual overrides.
              </p>
              <div className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-3">
                {orchestrators.map((option) => (
                  <div key={option.title} className="space-y-2">
                    <p className="text-sm font-semibold text-slate-900">
                      {option.title}
                    </p>
                    <ul className="list-disc space-y-1 pl-5 text-xs text-slate-600">
                      {option.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              id="module-guide"
              title="Module-by-Module Instructions"
              description="Detailed developer checklist for each service."
            >
              <div className="space-y-10">
                {moduleSections.map((module) => (
                  <article
                    key={module.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <h3 className="text-lg font-semibold text-slate-900">
                      {module.title}
                    </h3>
                    <ul className="mt-4 space-y-2 text-sm text-slate-600">
                      {module.points.map((point) => (
                        <li key={point} className="flex gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Section>

            <Section
              id="code-snippets"
              title="Key Implementation Snippets"
              description="Reference implementations for critical automation pieces."
            >
              <div className="space-y-8">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Google Drive watcher (polling) with fallback to S3 event consumer
                  </h3>
                  <CodeBlock title="watcher.py">
                    {`import os
import time
from datetime import datetime, timezone
from typing import Iterator

import boto3
from googleapiclient.discovery import build
from google.oauth2.service_account import Credentials

POLL_INTERVAL = int(os.getenv("WATCHER_POLL_SECONDS", "60"))
DRIVE_FOLDER_ID = os.environ["DRIVE_FOLDER_ID"]
STATE_TABLE = os.environ["STATE_TABLE"]  # DynamoDB table name
S3_BUCKET = os.environ["RAW_BUCKET"]

dynamodb = boto3.resource("dynamodb")
state_table = dynamodb.Table(STATE_TABLE)
sqs = boto3.resource("sqs").get_queue_by_name(QueueName=os.environ["EVENT_QUEUE"])


def drive_service():
    creds = Credentials.from_service_account_file(
        os.environ["GOOGLE_APPLICATION_CREDENTIALS"],
        scopes=["https://www.googleapis.com/auth/drive.readonly"],
    )
    return build("drive", "v3", credentials=creds)


def remember_episode(file_id: str) -> bool:
    resp = state_table.put_item(
        Item={"episode_id": file_id, "seen_at": datetime.now(timezone.utc).isoformat()},
        ConditionExpression="attribute_not_exists(episode_id)",
    )
    return bool(resp)


def iter_drive_files() -> Iterator[dict]:
    service = drive_service()
    query = f"'{DRIVE_FOLDER_ID}' in parents and trashed = false"
    results = service.files().list(q=query, fields="files(id,name,mimeType,modifiedTime)").execute()
    return results.get("files", [])


def main():
    while True:
        for file in iter_drive_files():
            if not file["mimeType"].startswith(("video/", "audio/")):
                continue
            try:
                if remember_episode(file["id"]):
                    sqs.send_message(
                        MessageBody="episode.ingested",
                        MessageAttributes={
                            "episode_id": {"StringValue": file["id"], "DataType": "String"},
                            "source": {"StringValue": "drive", "DataType": "String"},
                            "name": {"StringValue": file["name"], "DataType": "String"},
                        },
                    )
            except dynamodb.meta.client.exceptions.ConditionalCheckFailedException:
                continue
        time.sleep(POLL_INTERVAL)


if __name__ == "__main__":
    main()`}
                  </CodeBlock>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Whisper transcription with word-level timestamps
                  </h3>
                  <CodeBlock title="transcribe.py">
                    {`import json
import os
from pathlib import Path

import torch
import whisper

MODEL_NAME = os.getenv("WHISPER_MODEL", "large-v3")
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"


def normalize_segment(segment: dict) -> dict:
    text = segment["text"].strip()
    text = text[0].upper() + text[1:] if text else ""
    return {
        "id": segment["id"],
        "start": float(segment["start"]),
        "end": float(segment["end"]),
        "text": text,
        "words": [
            {"word": w["word"].strip(), "start": float(w["start"]), "end": float(w["end"])}
            for w in segment.get("words", [])
            if w.get("word", "").strip()
        ],
    }


def transcribe_episode(input_path: Path, output_dir: Path):
    model = whisper.load_model(MODEL_NAME, device=DEVICE)
    result = model.transcribe(str(input_path), word_timestamps=True, verbose=False)
    segments = [normalize_segment(seg) for seg in result["segments"]]

    output_dir.mkdir(parents=True, exist_ok=True)
    (output_dir / "segments.json").write_text(json.dumps(segments, indent=2))
    (output_dir / "language.txt").write_text(result["language"])
    with (output_dir / "full.txt").open("w") as f:
        for seg in segments:
            f.write(f\"[{seg['start']:.2f}->{seg['end']:.2f}] {seg['text']}\\n\")


if __name__ == "__main__":
    transcribe_episode(
        Path(os.environ["EPISODE_PATH"]),
        Path(os.environ["ARTIFACT_DIR"]),
    )`}
                  </CodeBlock>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Highlight scoring (prosody + language features)
                  </h3>
                  <CodeBlock title="score_clips.py">
                    {`import json
import os
from pathlib import Path
from dataclasses import dataclass
from typing import List

WINDOW_SECONDS = 60
STEP_SECONDS = 10


@dataclass
class FeatureWindow:
    start: float
    end: float
    linguistic: float
    acoustic: float
    novelty: float


def load_features(path: str) -> List[FeatureWindow]:
    data = json.loads(Path(path).read_text())
    return [FeatureWindow(**item) for item in data]


def engagement_score(window: FeatureWindow) -> float:
    return (
        0.55 * window.linguistic
        + 0.30 * window.acoustic
        + 0.15 * window.novelty
    )


def suppress_overlaps(windows: List[FeatureWindow], max_overlap: float = 0.4):
    selected = []
    for window in sorted(windows, key=engagement_score, reverse=True):
        if all(
            (min(window.end, w.end) - max(window.start, w.start))
            / (window.end - window.start)
            < max_overlap
            for w in selected
        ):
            selected.append(window)
    return selected


def rank_clips(windows: List[FeatureWindow], limit: int = 10):
    with_scores = [(engagement_score(w), w) for w in windows]
    ordered = [w for _, w in sorted(with_scores, key=lambda x: x[0], reverse=True)]
    return suppress_overlaps(ordered)[:limit]


def main():
    windows = load_features(os.environ["FEATURE_WINDOWS_PATH"])
    clips = rank_clips(windows, limit=int(os.getenv("CLIP_LIMIT", "8")))
    print(json.dumps([window.__dict__ | {"score": engagement_score(window)} for window in clips], indent=2))


if __name__ == "__main__":
    main()`}
                  </CodeBlock>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    FFmpeg cutting, branding, and subtitle burn-in
                  </h3>
                  <CodeBlock title="ffmpeg.sh">
                    {`# Cut clip and add intro/outro bumpers with crossfade
ffmpeg -y \\
  -ss ${"{CLIP_START}"} -to ${"{CLIP_END}"} -i master.mp4 \\
  -i brand_intro.mp4 -i brand_outro.mp4 \\
  -filter_complex \"[0:v]scale=1080:1920:force_original_aspect_ratio=decrease,setsar=1,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,format=yuv420p[v0]; \\
    [0:a]afade=t=in:ss=0:d=0.3,afade=t=out:st=${"{CLIP_DURATION}-0.3"}:d=0.3[a0]; \\
    [1:v][1:a][v0][a0]concat=n=2:v=1:a=1 [v1][a1]; \\
    [v1][2:v]xfade=transition=fade:duration=0.25:offset=${"{CLIP_DURATION-1}"}[v2]; \\
    [a1][2:a]acrossfade=d=0.25[a2]\" \\
  -map \"[v2]\" -map \"[a2]\" temp_clip.mp4

# Burn subtitles using drawtext with white bold font and black outline
ffmpeg -y -i temp_clip.mp4 -vf \"subtitles=clip.srt:force_style='Fontname=Arial,Bold=1,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=1,Outline=2,Shadow=0,MarginV=90,Alignment=2'\" \\
  -c:a copy final_clip.mp4`}
                  </CodeBlock>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    YouTube upload & scheduling with pinned comment
                  </h3>
                  <CodeBlock title="youtube_publish.py">
                    {`import os
from datetime import datetime, timedelta, timezone
from typing import List

import google.auth.transport.requests
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

SCOPES = [
    "https://www.googleapis.com/auth/youtube.upload",
    "https://www.googleapis.com/auth/youtube.force-ssl",
]


def youtube_client():
    creds = Credentials.from_authorized_user_file(
        os.environ["YOUTUBE_TOKEN_PATH"],
        scopes=SCOPES,
    )
    if creds.expired and creds.refresh_token:
        creds.refresh(google.auth.transport.requests.Request())
    return build("youtube", "v3", credentials=creds, cache_discovery=False)


def upload_clip(
    path: str,
    title: str,
    description: str,
    tags: List[str],
    category_id: str,
    publish_time: datetime,
    privacy: str = "private",
    thumbnail_path: str | None = None,
) -> str:
    yt = youtube_client()
    body = {
        "snippet": {
            "title": title,
            "description": description,
            "tags": tags,
            "categoryId": category_id,
        },
        "status": {
            "privacyStatus": privacy,
            "publishAt": publish_time.astimezone(timezone.utc)
            .isoformat()
            .replace("+00:00", "Z"),
            "selfDeclaredMadeForKids": False,
        },
    }
    request = yt.videos().insert(
        part="snippet,status",
        body=body,
        media_body=MediaFileUpload(path, chunksize=-1, resumable=True),
    )
    response = None
    while response is None:
        _, response = request.next_chunk()
    video_id = response["id"]
    if thumbnail_path:
        yt.thumbnails().set(videoId=video_id, media_body=thumbnail_path).execute()
    return video_id


def post_and_pin_comment(video_id: str, message: str) -> tuple[str, str]:
    yt = youtube_client()
    inserted = yt.commentThreads().insert(
        part="snippet",
        body={
            "snippet": {
                "videoId": video_id,
                "topLevelComment": {"snippet": {"textOriginal": message}},
            }
        },
    ).execute()
    thread_id = inserted["id"]
    comment_id = inserted["snippet"]["topLevelComment"]["id"]
    yt.commentThreads().update(
        part="snippet",
        body={
            "id": thread_id,
            "snippet": {
                "videoId": video_id,
                "topLevelComment": {"snippet": {"textOriginal": message}},
                "canReply": True,
                "isPublic": True,
                "sticky": True,
            },
        },
    ).execute()
    return thread_id, comment_id


if __name__ == "__main__":
    publish_at = datetime.now(timezone.utc) + timedelta(hours=6)
    video_id = upload_clip(
        path=os.environ["CLIP_PATH"],
        title=os.environ["CLIP_TITLE"],
        description=os.environ["CLIP_DESCRIPTION"],
        tags=os.environ["CLIP_TAGS"].split(","),
        category_id="22",
        publish_time=publish_at,
        privacy="private",
        thumbnail_path=os.getenv("THUMBNAIL_PATH"),
    )
    post_and_pin_comment(video_id, os.environ["PINNED_COMMENT"])`}
                  </CodeBlock>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Rotating pinned comment hook (post-upload job)
                  </h3>
                  <CodeBlock title="comment_hook.py">
                    {`import json
import random

HOOKS = [
    "🔥 What would you have said here? Drop it below 👇",
    "😂 Who else relates? Tell us your story!",
    "💭 Agree or disagree - explain in one sentence.",
    "🤔 Would you try this? Let us know why!",
]


def choose_hook(clip_tags: list[str]) -> str:
    if {"funny", "humor"} & set(tag.lower() for tag in clip_tags):
        return HOOKS[1]
    return random.choice(HOOKS)


if __name__ == "__main__":
    tags = json.loads(os.environ["CLIP_TAGS"])
    print(choose_hook(tags))`}
                  </CodeBlock>
                </div>
              </div>
            </Section>

            <Section
              id="prompting"
              title="Prompt Templates"
              description="Use with GPT-4.1 or GPT-4o-mini for fast metadata generation."
            >
              <CodeBlock title="Caption prompt">
                {`You are a short-form video copywriter.
Given this clip transcript and tags: <<TRANSCRIPT>>
Tags: <<TAGS>>
Tone: <<TONE>>
Produce JSON with keys:
- caption (8-14 words, punchy, includes hook)
- hashtags (array of 10 platform-friendly hashtags, no spaces, lowercase)
- title (optional alternative title <=60 chars)
- pinned_comment (1 engaging sentence)
Ensure caption references a concrete insight or quote. Avoid emojis unless tone is playful.`}
              </CodeBlock>
              <CodeBlock title="Thumbnail overlay prompt (optional image generator)">
                {`Design a bold vertical thumbnail overlay.
Context: <<TRANSCRIPT SUMMARY>>
Audience: curious scroll-stopper for YouTube Shorts
Include: 3-4 word headline, white text with black shadow, brand accent color #5B7CFA bar, place top third.
Keep background transparent.`}
              </CodeBlock>
            </Section>

            <Section
              id="config"
              title="Configuration Template"
              description="Single source of truth for schedules, thresholds, and credentials."
            >
              <CodeBlock title="config.yaml">
                {`orchestration:
  provider: airflow # or step-functions, n8n
  queue: sqs://podcast-pipeline.fifo
  retry_policy:
    max_retries: 5
    backoff_seconds: [30, 120, 300, 900, 1800]

ingestion:
  sources:
    - type: s3
      bucket: podcast-episodes
      prefix: uploads/
    - type: drive
      folder_id: 1AbCdEfGh
  media_format:
    resolution: 1920x1080
    codec: h264
    audio_codec: aac

transcription:
  engine: whisper
  model: large-v3
  confidence_threshold: 0.85
  diarization: true

highlighting:
  clip_length_seconds: [45, 58]
  minimum_gap_seconds: 20
  acoustic_weight: 0.3
  linguistic_weight: 0.55
  novelty_weight: 0.15
  laugh_boost: 0.12

rendering:
  orientation: vertical
  intro_asset: s3://brand-assets/intro.mp4
  outro_asset: s3://brand-assets/outro.mp4
  subtitle:
    font: Arial
    color: \"#FFFFFF\"
    outline: 2
    margin_v: 90

publishing:
  quota_per_day: 2
  schedule:
    timezone: America/Los_Angeles
    slots:
      - \"13:00\"
      - \"21:00\"
  youtube:
    category_id: 22
    privacy: private
  platforms:
    youtube: true
    tiktok: false
    reels: optional

monitoring:
  slack_webhook: https://hooks.slack.com/services/...
  email_on_failure: ops@example.com
  dashboard:
    type: grafana
    datasource: prometheus

secrets:
  youtube_token_path: /secrets/youtube.json
  openai_api_key: env:OPENAI_API_KEY
  google_credentials: /secrets/google.json`}
              </CodeBlock>
            </Section>

            <Section
              id="deployment"
              title="Deployment & Operations"
              description="Three production-ready deployment strategies with schedules."
            >
              <div className="space-y-6">
                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-base font-semibold text-slate-900">
                    Option A - Dockerized microservices on VPS
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>Build images for each worker (`docker build -t pipeline-transcriber services/transcriber`).</li>
                    <li>Compose stack with Traefik ingress, Redis Streams, Postgres, MinIO (S3-compatible).</li>
                    <li>Use systemd timers or cron (`0 6 * * * docker exec scheduler run`) to enforce daily slots.</li>
                    <li>Install Prometheus node exporter for metrics consumed by Grafana dashboard.</li>
                  </ul>
                </article>
                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-base font-semibold text-slate-900">
                    Option B - n8n + serverless workers
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>Host n8n on Vercel Edge Functions or Fly.io with persistent database (Supabase).</li>
                    <li>Configure Drive/S3 webhook triggers to kick workflow; call out to AWS Lambda for heavy tasks.</li>
                    <li>Store outputs on S3; use Step Functions to schedule YouTube uploads via EventBridge cron.</li>
                    <li>Send logs to CloudWatch + forward to Slack using EventBridge rule.</li>
                  </ul>
                </article>
                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-base font-semibold text-slate-900">
                    Option C - Managed Airflow (Cloud Composer)
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>Define DAG with sensors for GCS uploads or HTTP pollers for RSS.</li>
                    <li>Operators call KubernetesPodOperator to run GPU workloads (Whisper) in GKE autopilot.</li>
                    <li>Use Airflow Variables for schedule slots; dynamic task sets ensure two clips/day.</li>
                    <li>Export Airflow metrics to Stackdriver; integrate On-call rotation pager for SLA breaches.</li>
                  </ul>
                </article>
              </div>
            </Section>

            <Section
              id="error-handling"
              title="Error Handling & Resilience"
              description="Policy recommendations for retries, fallbacks, and auditing."
            >
              <ul className="space-y-2">
                <li>
                  <strong>Retry strategy:</strong> exponential backoff with jitter, max 5 attempts. Categorize errors
                  (transient, quota, fatal) and escalate fatal ones to Slack/email immediately.
                </li>
                <li>
                  <strong>Quota management:</strong> track API usage via Redis counters; throttle uploads if YouTube quota
                  dips below 20% daily allowance.
                </li>
                <li>
                  <strong>Fallbacks:</strong> if transcript confidence &lt; threshold, queue for manual review and skip clip.
                  If subtitle rendering fails, publish version without burn-in but mark run as degraded.
                </li>
                <li>
                  <strong>Audit trail:</strong> store run manifest (JSON) summarizing each step, input hashes, scores, and
                  output URLs; surface in dashboard for compliance.
                </li>
                <li>
                  <strong>Security:</strong> rotate refresh tokens every 90 days, enforce IAM conditions, log secret access
                  attempts, and enable MFA for dashboard logins.
                </li>
              </ul>
            </Section>

            <Section
              id="testing"
              title="Verification Plan"
              description="Minimal tests guaranteeing correctness before production rollout."
            >
              <ul className="space-y-2">
                <li>
                  <strong>Unit tests:</strong> highlight scoring metrics, subtitle segmentation, caption prompt sanitization.
                </li>
                <li>
                  <strong>Integration tests:</strong> run pipeline on 5-minute fixture episode; assert clip count,
                  subtitle sync accuracy, metadata presence, and upload dry-run success (mock YouTube API).
                </li>
                <li>
                  <strong>Regression suite:</strong> store golden transcripts/clips; diff new outputs for drift on model
                  changes; run nightly.
                </li>
                <li>
                  <strong>Load test:</strong> backfill 10 episodes concurrently; ensure queue drains &lt; 30 min and CPU/GPU
                  utilization within limits.
                </li>
                <li>
                  <strong>Observability checks:</strong> synthetic heartbeat that posts to log sink hourly; alert if missing.
                </li>
              </ul>
            </Section>

            <Section
              id="scalability"
              title="Scalability Roadmap"
              description="Guidance for multi-channel expansion and higher throughput."
            >
              <ul className="space-y-2">
                <li>Introduce channel dimension to metadata, with per-channel configuration overrides and quotas.</li>
                <li>Sharde transcription and rendering across GPU pools; use Kubernetes HPA to scale pods on queue depth.</li>
                <li>Warm caches for embeddings and keyword models to reduce cold-start latency.</li>
                <li>Implement retention policy: archive raws after 30 days, store clips long-term in Glacier/Deep Archive.</li>
                <li>Add human-in-the-loop review portal for top-performing channels to tweak metadata before publish.</li>
              </ul>
            </Section>
          </div>
        </main>
      </div>
    </div>
  );
}
