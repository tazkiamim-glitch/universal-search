import { Content } from "./types";

export type SearchResultItem = Content;

const now = Date.now();
const in30m = new Date(now + 30 * 60 * 1000).toISOString();

export const mockQueryResults = new Map<string, SearchResultItem[]>([
  [
    "Photosynthesis",
    [
      {
        id: "q-ps-anim-1",
        topicId: "tp-photosynthesis",
        type: "ANIMATED_VIDEO",
        title: "Photosynthesis Explained",
        isFree: true,
        durationSec: 540,
      },
      {
        id: "q-ps-anim-2",
        topicId: "tp-photosynthesis",
        type: "ANIMATED_VIDEO",
        title: "The Calvin Cycle",
        isFree: true,
        durationSec: 600,
      },
      {
        id: "q-ps-pdf-1",
        topicId: "tp-photosynthesis",
        type: "PDF_NOTES",
        title: "Photosynthesis Summary Notes",
        isFree: true,
      },
    ],
  ],
  [
    "Quadratic Roots",
    [
      {
        id: "q-qr-rec-1",
        topicId: "tp-quadratic-roots",
        type: "RECORDED_CLASS",
        title: "Mastering Quadratic Equations",
        isFree: false,
        durationSec: 2400,
      },
      {
        id: "q-qr-quiz-1",
        topicId: "tp-quadratic-roots",
        type: "QUIZ",
        title: "Quiz: Finding Roots",
        isFree: true,
      },
      {
        id: "q-qr-quiz-2",
        topicId: "tp-quadratic-roots",
        type: "QUIZ",
        title: "Quiz: The Discriminant",
        isFree: true,
      },
      {
        id: "q-qr-quiz-3",
        topicId: "tp-quadratic-roots",
        type: "QUIZ",
        title: "Quiz: Word Problems",
        isFree: true,
      },
    ],
  ],
  [
    "নিউটের গতি-সূত্র",
    [
      {
        id: "q-newton-live-1",
        topicId: "tp-newton-laws",
        type: "LIVE_CLASS",
        title: "Live Problem Solving: Newton's Laws",
        isFree: true,
        startsAt: in30m,
      },
      {
        id: "q-newton-smart-1",
        topicId: "tp-newton-laws",
        type: "SMART_NOTE",
        title: "Smart Notes: First Law",
        isFree: false,
      },
      {
        id: "q-newton-smart-2",
        topicId: "tp-newton-laws",
        type: "SMART_NOTE",
        title: "Smart Notes: F=ma",
        isFree: false,
      },
    ],
  ],
  // Support the variant used in trending seeds as well
  [
    "নিউটনের গতি-সূত্র",
    [
      {
        id: "q-newton-live-1b",
        topicId: "tp-newton-laws",
        type: "LIVE_CLASS",
        title: "Live Problem Solving: Newton's Laws",
        isFree: true,
        startsAt: in30m,
      },
      {
        id: "q-newton-smart-1b",
        topicId: "tp-newton-laws",
        type: "SMART_NOTE",
        title: "Smart Notes: First Law",
        isFree: false,
      },
      {
        id: "q-newton-smart-2b",
        topicId: "tp-newton-laws",
        type: "SMART_NOTE",
        title: "Smart Notes: F=ma",
        isFree: false,
      },
    ],
  ],
  [
    "বাংলা ১ম পত্র",
    [
      {
        id: "q-bn1-pdf-1",
        topicId: "tp-bangla-paper1",
        type: "PDF_NOTES",
        title: "Poem Analysis PDF",
        isFree: true,
      },
      {
        id: "q-bn1-pdf-2",
        topicId: "tp-bangla-paper1",
        type: "PDF_NOTES",
        title: "Short Story Summary PDF",
        isFree: true,
      },
      {
        id: "q-bn1-pdf-3",
        topicId: "tp-bangla-paper1",
        type: "PDF_NOTES",
        title: "Grammar Quick Reference PDF",
        isFree: true,
      },
      {
        id: "q-bn1-pdf-4",
        topicId: "tp-bangla-paper1",
        type: "PDF_NOTES",
        title: "Essay Writing Tips PDF",
        isFree: true,
      },
    ],
  ],
  [
    "Algebra",
    [
      {
        id: "q-alg-rec-1",
        topicId: "tp-algebra",
        type: "RECORDED_CLASS",
        title: "Algebra Basics",
        isFree: true,
        durationSec: 1800,
      },
      {
        id: "q-alg-rec-2",
        topicId: "tp-algebra",
        type: "RECORDED_CLASS",
        title: "Advanced Algebra Techniques",
        isFree: false,
        durationSec: 2100,
      },
      {
        id: "q-alg-cq-1",
        topicId: "tp-algebra",
        type: "CQ_EXAM",
        title: "CQ Exam - Polynomials",
        isFree: false,
      },
    ],
  ],
]);


