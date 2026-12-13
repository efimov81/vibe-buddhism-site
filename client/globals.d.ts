type AnalyticsEvent =
  | [
      | "wisdom_next"
      | "project_released"
      | "enlightenment_achieved"
      | "sound_enabled"
      | "master_path_view"
      | "master_path_copy"
      | "master_biography_download",
    ]
  | ["oracle_question_selected", { problem_id: string }]
  | ["master_chapter_open", { chapter_id: string }];

interface Window {
  gtag: (...args: [string, ...unknown[]]) => void;
  trackVibe?: (...event: AnalyticsEvent) => void;
  dataLayer?: IArguments[];
  [key: `ga-disable-${string}`]: boolean;
}
