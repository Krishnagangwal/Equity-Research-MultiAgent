import type {Reel} from '../types.ts';

/** Part 1 with the second hook, in the two-texts-at-most layout. */
export const part1b: Reel = {
  id: 'part1b',
  layout: 'minimal',
  keywords: ['$990M', '$90M', '$400M', '$500M', '$200K', 'banker', 'catch', 'HIRING'],
  hook: {
    millions: 990,
    sub: '3 startups. 180+ roles.',
    zoom: {cue: 'raised', until: 'and all'},
    pop: '$990M',
    second: {cue: 'and all', label: 'The last one pays an intern', value: 'up to $200K'},
  },
  companies: [
    {
      name: 'Runlayer',
      countdown: 3,
      start: 'the first startup',
      beats: [
        {type: 'name', cue: 'Runlayer'},
        {type: 'clear', cue: 'governing'},
        {type: 'funding', cue: '$90M', millions: 90},
        {type: 'text', cue: '22', text: '22 open roles'},
        {type: 'text', cue: 'forward', text: 'Forward Deployed Engineer'},
      ],
    },
    {
      name: 'Rogo',
      countdown: 2,
      start: 'but the second company',
      beats: [
        {type: 'zoom', cue: 'but the second', until: '$400M'},
        {type: 'funding', cue: '$400M', millions: 400},
        {type: 'zoom', cue: 'apparently', until: 'forward'},
        {type: 'text', cue: 'forward', text: 'Forward Deployed Banker'},
        {type: 'name', cue: 'AI that does'},
        {type: 'clear', cue: 'research'},
        {type: 'text', cue: '96', text: '~96 open roles'},
        {type: 'text', cue: 'mostly', text: 'Mostly New York City'},
      ],
    },
    {
      name: 'Exa',
      countdown: 1,
      start: 'finally',
      beats: [
        {type: 'zoom', cue: 'finally', until: '$500M'},
        {type: 'funding', cue: '$500M', millions: 500},
        {type: 'text', cue: 'internship', text: 'Software Engineer, Intern'},
        {type: 'stat', cue: '$200K', value: '$100–200K'},
        {type: 'clear', cue: "but there's"},
        {type: 'zoom', cue: 'one catch', until: "it's called"},
        {type: 'name', cue: 'Exa'},
        {type: 'clear', cue: 'agents'},
        {type: 'text', cue: 'full-time', text: 'Full-time, in San Francisco'},
        {type: 'text', cue: 'take one', text: 'One semester off'},
        {type: 'text', cue: 'off', text: 'Sponsors internationals'},
      ],
    },
  ],
  cta: {
    cue: 'comment',
    label: 'Comment',
    keyword: 'HIRING',
    next: {text: 'Part 2 tomorrow', cue: 'part 2'},
    loop: "so you don't",
  },
};
