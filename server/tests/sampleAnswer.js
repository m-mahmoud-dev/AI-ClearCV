// A made-up AI answer for the CV in files.js.
export const sampleAnswer = {
  isResume: true,
  score: 64,
  summary: 'A clear, short CV with one strong result. The job entry needs more detail.',
  strengths: ['Gives a real number for daily customer requests', 'Lists relevant skills'],
  weaknesses: ['Only one achievement', 'No education section'],
  sections: [
    { name: 'Work experience', score: 55, feedback: 'Add two or three results for this job.' },
    { name: 'Skills', score: 70, feedback: 'Say how well you speak French.' },
  ],
  missingSections: ['Education'],
  recommendations: [
    { title: 'Add results', detail: 'Say what changed because of your work, such as faster replies.' },
    { title: 'Add your education', detail: 'List your highest qualification with the year.' },
  ],
  rewrites: [
    {
      section: 'Work experience',
      original: 'Answered 40 customer requests a day by phone and email',
      improved: 'Resolved 40 customer requests a day by phone and email, with a satisfaction score of [score]',
      reason: 'It shows the result as well as the volume.',
    },
  ],
};
