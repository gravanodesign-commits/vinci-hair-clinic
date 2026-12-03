// Ask Vinci content per page. [chip, question, thinking status, answer]
type QA = [string,string,string,string][];
export const femaleLp: { qa: QA; fallback: string } = {
 "qa": [
  [
   "Book a free consultation",
   "I’d like to book a free consultation",
   "Getting your booking options…",
   "Great. Your consultation is with a trichologist, in clinic, free and with no obligation. Fill in the form on this page or call 020 7486 2331 and we’ll find a time that suits you."
  ],
  [
   "Treatment prices",
   "How much does treatment cost?",
   "Checking our latest prices…",
   "Hair transplants start from £4,250, medical and injectable treatments from £300 and scalp micropigmentation from £1,500. After your consultation you’ll get a written plan with a fixed price."
  ],
  [
   "Am I a candidate?",
   "Am I a candidate?",
   "Looking at what affects suitability…",
   "It depends on the cause of your hair loss and the quality of your donor hair. Treatment is for adults aged 18 and over. A trichologist will examine your scalp, and if treatment won’t help, we’ll tell you."
  ],
  [
   "Clinics near me",
   "Where are your clinics?",
   "Finding clinics near you…",
   "Surgery takes place in London (Harley Street) and Manchester. Consultations are also available in Birmingham, Bristol, Newcastle, Glasgow, Belfast and Dublin."
  ],
  [
   "Finance",
   "Do you offer finance?",
   "Looking up finance options…",
   "Yes. 0% finance is available, subject to status. We’ll go through the options and monthly costs with you at your consultation."
  ],
  [
   "Is the consultation really free?",
   "Is the consultation really free?",
   "Checking consultation details…",
   "Yes. Your consultation with a trichologist is free and there’s no obligation. Blood tests, if recommended, are charged separately."
  ]
 ],
 "fallback": "Thanks for your question. A trichologist can answer this properly at your free consultation — book using the form on this page or call 020 7486 2331."
};

export const home: { qa: QA; fallback: string } = {
 qa: [
  ['Book a free evaluation','I’d like to book a free evaluation','Getting your booking options…','Great. Your evaluation is free, with no obligation, online or in clinic. Book online or call 020 7486 2331 and we’ll find a time that suits you.'],
  ['Treatment prices','How much does treatment cost?','Checking our latest prices…','Hair transplants start from £4,250, medical and injectable treatments from £300 and scalp micropigmentation from £1,500. After your evaluation you’ll get a written plan with a fixed price.'],
  ['Am I a candidate?','Am I a candidate?','Looking at what affects suitability…','It depends on the cause of your hair loss and the quality of your donor hair. Treatment is for adults aged 18 and over. A specialist will assess you, and if treatment won’t help, we’ll tell you.'],
  ['Clinics near me','Where are your clinics?','Finding clinics near you…','In the UK, surgery takes place in London (Harley Street) and Manchester, with consultations in more cities. Vinci also has clinics in 13 countries — see Our Clinics for the full list.'],
  ['Finance','Do you offer finance?','Looking up finance options…','Yes. 0% finance is available, subject to status. We’ll go through the options and monthly costs with you at your evaluation.'],
  ['Is the evaluation really free?','Is the evaluation really free?','Checking evaluation details…','Yes. Your evaluation with a hair restoration specialist is free, with no obligation to go ahead.'],
 ],
 fallback: 'Thanks for your question. A specialist can answer this properly at your free evaluation — book online or call 020 7486 2331.',
};
