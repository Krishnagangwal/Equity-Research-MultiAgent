/** A spoken phrase to sync to, with an optional offset in seconds. */
export type Cue = string | [phrase: string, offset: number];

export type Word = {text: string; start: number; end: number};
export type Transcript = {durationInFrames: number; words: Word[]};

export type Role = {
  title: string;
  location?: string;
  salary?: string;
  /** Defaults to a 0.15s stagger after the previous role. */
  cue?: Cue;
  /** Reveals the salary later than the card. */
  salaryCue?: Cue;
  highlight?: boolean;
};

export type Line = {text: string; cue: Cue};

export type Company = {
  name: string;
  countdown: number;
  teaser: string;
  /** The first words spoken about this company. */
  start: Cue;
  /** Beats must be listed in the order they are spoken. */
  beats: Beat[];
};

export type Beat =
  | {type: 'zoom'; cue: Cue; until: Cue}
  | {type: 'name'; cue: Cue; lines?: Line[]; chips?: Line[]}
  | {type: 'funding'; cue: Cue; label: string; millions: number; meta?: string}
  | {type: 'roles'; cue: Cue; roles: Role[]}
  | {type: 'catch'; cue: Cue; title: string; items: Line[]}
  | {type: 'clear'; cue: Cue};

export type Reel = {
  id: string;
  keywords: string[];
  hook: {
    millions: number;
    sub: string;
    teaser: string;
    zoom: {cue: Cue; until: Cue};
    pop: Cue;
    second: {cue: Cue; label: string; value: string};
  };
  companies: Company[];
  cta: {
    cue: Cue;
    teaser: string;
    label: string;
    keyword: string;
    promise: Line;
    next: Line;
    /** The hook composition returns here so the loop is seamless. */
    loop: Cue;
  };
};
