// src/data/application.ts
export const application = {
  values: {
    '650070356098dea57335afe6': '',         // unanswered
    '650070356098dea57335aff0': 'bar',      // answered
    '650070346098dea57335afcd': null,       // unanswered
    '650070346098dea57335afcf': '',         // unanswered
    '650070356098dea57335afee': '',         // unanswered
    '650070356098dea57335afe4': [],         // unanswered
    '650070356098dea57335aff2': 'baz',      // answered
  },
  forms: [
    {
      id: '650070356098dea57335afde',
      name: 'Form 1',
      sections: [
        {
          id: '650070356098dea57335afdb',
          name: 'Section 1',
          questions: [
            { id: '650070346098dea57335afcd', hide: false },
            { id: '650070346098dea57335afcf', hide: false }
          ]
        },
        {
          id: '650070356098dea57335afdc',
          name: 'Section 2',
          questions: [
            { id: '650070346098dea57335afd1', hide: true }
          ]
        }
      ]
    },
    {
      id: '650070356098dea57335afe8',
      name: 'Form 2',
      sections: [
        {
          id: '650070356098dea57335b00c',
          name: 'Section 1',
          questions: [
            { id: '650070356098dea57335afe4', hide: false },
            { id: '650070356098dea57335afe6', hide: false }
          ]
        }
      ]
    },
    {
      id: '650070356098dea57335aff6',
      name: 'Form 3',
      sections: [
        {
          id: '650070356098dea57335aff3',
          name: 'Section 1',
          questions: [
            { id: '650070356098dea57335afee', hide: false },
            { id: '650070356098dea57335aff0', hide: false }
          ]
        },
        {
          id: '650070356098dea57335aff4',
          name: 'Section 2',
          questions: [
            { id: '650070356098dea57335aff2', hide: false }
          ]
        }
      ]
    }
  ]
} as const;
