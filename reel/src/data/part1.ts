import type {Reel} from '../types.ts';

export const part1: Reel = {
  id: 'part1',
  layout: 'full',
  keywords: ['billion', '200', '$90M', '$400M', '$500M', '$200K', 'banker', 'catch', 'HIRING'],
  hook: {
    millions: 990,
    sub: '3 startups. 180+ roles.',
    teaser: 'Next: $400M startup 👀',
    zoom: {cue: 'raised', until: 'and opened'},
    pop: 'billion',
    second: {cue: 'opened', label: 'The last one pays an intern', value: 'up to $200K'},
  },
  companies: [
    {
      name: 'Runlayer',
      countdown: 3,
      teaser: 'Next: $400M startup 👀',
      start: 'the first startup',
      beats: [
        {
          type: 'name',
          cue: 'Runlayer',
          lines: [
            {text: 'Control layer for enterprise AI', cue: 'control layer'},
            {text: 'Governs what AI agents can access', cue: 'governing'},
          ],
        },
        {type: 'clear', cue: 'it just'},
        {type: 'funding', cue: '$90M', label: 'Runlayer raised', millions: 90},
        {
          type: 'roles',
          cue: '22',
          roles: [
            {title: '22 open roles'},
            {title: 'Forward Deployed Engineer', location: 'US timezones', cue: 'forward', highlight: true},
          ],
        },
      ],
    },
    {
      name: 'Rogo',
      countdown: 2,
      teaser: 'Next: $200K intern 👀',
      start: 'but the second company',
      beats: [
        {type: 'zoom', cue: 'but the second', until: '$400M'},
        {type: 'funding', cue: '$400M', label: 'Company 2 raised', millions: 400, meta: 'Series E'},
        {type: 'zoom', cue: 'apparently', until: 'forward'},
        {
          type: 'roles',
          cue: 'forward',
          roles: [{title: 'Forward Deployed Banker', highlight: true}],
        },
        {
          type: 'name',
          cue: 'AI that does',
          lines: [{text: "AI for Wall Street's grunt work", cue: "Wall Street's"}],
          chips: [
            {text: 'Research', cue: 'research'},
            {text: 'Models', cue: 'models'},
            {text: 'Memos', cue: 'memos'},
          ],
        },
        {
          type: 'roles',
          cue: '96',
          roles: [
            {title: '~96 open roles'},
            {title: 'Mostly New York City'},
            {title: 'Forward Deployed Banker', highlight: true},
          ],
        },
      ],
    },
    {
      name: 'Exa',
      countdown: 1,
      teaser: 'Comment HIRING 👇',
      start: 'finally',
      beats: [
        {type: 'zoom', cue: 'finally', until: '$500M'},
        {type: 'funding', cue: '$500M', label: 'Company 3 raised', millions: 500, meta: '$7B valuation'},
        {
          type: 'roles',
          cue: 'an internship',
          roles: [
            {title: '69 open roles'},
            {
              title: 'Software Engineer, Intern',
              salary: '$100–200K',
              cue: 'internship',
              salaryCue: '$200K',
              highlight: true,
            },
          ],
        },
        {type: 'clear', cue: "but there's"},
        {type: 'zoom', cue: 'one catch', until: "it's called"},
        {
          type: 'name',
          cue: 'Exa',
          lines: [
            {text: 'Search engine for AI agents', cue: 'search engine'},
            {text: 'Not for humans', cue: 'not humans'},
          ],
        },
        {
          type: 'catch',
          cue: 'the catch',
          title: 'The catch',
          items: [
            {text: 'Full-time, in person in SF', cue: 'full-time'},
            {text: 'One semester off college', cue: 'one semester'},
            {text: 'Sponsors internationals', cue: 'off'},
          ],
        },
      ],
    },
  ],
  cta: {
    cue: 'comment',
    teaser: 'Comment HIRING 👇',
    label: 'Comment',
    keyword: 'HIRING',
    promise: {text: "I'll DM all 3 careers links", cue: 'all 3'},
    next: {text: 'Part 2 tomorrow', cue: 'part 2'},
    loop: "so you don't",
  },
};
