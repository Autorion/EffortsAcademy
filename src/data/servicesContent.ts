// Content transcribed from the academy's three supplied four-page pamphlets.
// Confirm publication consent for every named student/photo/result and current offers before deployment.
// To add a student: put their approved photo in public/services-media and append one object to the appropriate achievements array.
export type Achievement = { id: string; name: string; image: string; achievement: string; score?: string; position?: string };
export type Programme = { id: string; range: string; short: string; title: string; description: string; subjects: string[]; features: string[]; achievements: Achievement[] };
export const programmes: Programme[] = [
  { id: 'coaching-1-4', range: '1st – 4th', short: 'Foundation years', title: 'Nurturing Young Minds',
    description: 'Children learn at their own pace through joyful learning, practice and revision. Experienced teachers guide each child with care, discipline and strong values.',
    subjects: ['Mathematics & Vedic Maths', 'Science & environmental studies', 'History & geography', 'Languages'],
    features: ['Daily in-depth teaching as per NEP', 'Joyful learning', 'Tables and Vedic Maths', 'Homework checking with personal attention', 'Revision and doubt-solving sessions', 'Individual performance analysis and regular parent feedback'],
    achievements: [
      {id:'primary-speaking',name:'Anandi Gosavi',image:'primary-speaking.webp',achievement:'Delivering a speech in front of fellow students'},
      {id:'primary-project',name:'Shivansh Veer',image:'primary-project.webp',achievement:'Displaying his project work'},
      {id:'primary-tables',name:'Sejal Manza',image:'primary-tables.webp',achievement:'Winner of the tables recitation competition'},
      {id:'primary-scholarship',name:'Sejal Manza',image:'primary-scholarship.webp',achievement:'Receiving a 50% scholarship certificate'},
      {id:'primary-map',name:'Martand More & Shamika Revale',image:'primary-map.webp',achievement:'Displaying their map skills'},
    ] },
  { id: 'coaching-5-7', range: '5th – 7th', short: 'Conceptual development', title: 'Insightful Mentoring',
    description: 'A transition phase in which students develop conceptual understanding, analytical thinking and strong study habits through structured guidance.',
    subjects: ['Mathematics & problem solving', 'Science & Technology', 'History & Geography', 'Marathi, Hindi & English grammar and composition'],
    features: ['Daily in-depth teaching as per NEP', 'Homework checking with personal attention', 'Revision and doubt-solving sessions', 'Weekly tests and preliminary examinations', 'Pre-foundation course for future competitive examinations', 'Individual performance analysis and regular parent feedback'],
    achievements: [
      {id:'middle-performance',name:'Kaivalya Shinde, Avisha Kulkarni & Gautami Late',image:'middle-performance.webp',achievement:'Delivering a confident performance'},
      {id:'middle-project',name:'Martand More',image:'middle-project.webp',achievement:'Displaying his project work'},
      {id:'middle-certificate',name:'Aradhya Garud',image:'middle-certificate.webp',achievement:'Certificate of achievement'},
      {id:'middle-art',name:'Aarohi Jawale',image:'middle-art.webp',achievement:'Displaying her artwork to fellow students'},
      {id:'middle-scholarship',name:'Aarohi Shivale',image:'middle-scholarship.webp',achievement:'Topped the academy’s CET for Beti Bachao Beti Padhao scholarships'},
    ] },
  { id: 'coaching-8-10', range: '8th – 10th', short: 'Academic excellence', title: 'Building Strong Foundations for Careers',
    description: 'Master the board curriculum, strengthen subject knowledge, prepare for board exams and build a foundation for future careers.',
    subjects: ['Mathematics & analytical skills', 'Science & Technology', 'History & Geography', 'Marathi, Hindi & English grammar and composition'],
    features: ['Daily in-depth teaching as per NEP and time management skills', 'Homework checking with personal attention', 'Revision and doubt-solving sessions', 'Weekly tests and preliminary examinations', 'Foundation course for future competitive examinations', 'Individual performance analysis and regular parent feedback'],
    achievements: [
      {id:'senior-result-08',name:'Arjun Dighe',image:'senior-result-08.webp',achievement:'10th SSC Board Exams',score:'95.80%'},
      {id:'senior-result-07',name:'Sahil Phadtare',image:'senior-result-07.webp',achievement:'10th SSC Board Exams',score:'92.40%'},
      {id:'senior-result-06',name:'Tanvi Dighe',image:'senior-result-06.webp',achievement:'10th SSC Board Exams',score:'90%'},
      {id:'senior-result-05',name:'Anvi Shinde',image:'senior-result-05.webp',achievement:'10th SSC Board Exams',score:'88.60%'},
      {id:'senior-result-04',name:'Disha Ubhe',image:'senior-result-04.webp',achievement:'9th Standard',score:'92.67%'},
      {id:'senior-result-03',name:'Shaurya Turke',image:'senior-result-03.webp',achievement:'9th Standard',score:'90.17%'},
      {id:'senior-result-02',name:'Gautami Late',image:'senior-result-02.webp',achievement:'8th Standard',score:'92.50%'},
      {id:'senior-result-01',name:'Tanishka Mahajan',image:'senior-result-01.webp',achievement:'8th Standard',score:'90.30%'},
    ] },
];
export const smartValues = [ ['S','Sincere','Honest, caring, kind-hearted'], ['M','Meritorious','Strives for excellence'], ['A','Attentive','Focused, listening, curious'], ['R','Responsible','Reliable, organized, duty-bound'], ['T','Talented','Creative, skilled, multitalented'] ];
// Existing homepage copy is not independently verified. Do not mark as approved without the academy's confirmation.
export const serviceReviews = [
 {name:'Priya Sharma',role:'Parent of 7th Std Student',quote:'My daughter’s grades improved significantly after joining Efforts Academy. The teachers are very supportive!',approved:false,demo:false},
 {name:'Rahul Patil',role:'10th Std Student',quote:'The weekly test series really helped me prepare for my board exams. I scored 95%!',approved:false,demo:false},
 {name:'Anita Desai',role:'Parent of 4th Std Student',quote:'Excellent coaching institute with a personal touch. Highly recommended for all parents.',approved:false,demo:false},
 {name:'Sample Parent 1',role:'Example: Parent of 6th Std Student',quote:'The regular practice sessions make it easier for my child to understand difficult topics.',approved:false,demo:true},
 {name:'Sample Student 1',role:'Example: 9th Std Student',quote:'I feel more confident asking questions and revising lessons before tests.',approved:false,demo:true},
 {name:'Sample Parent 2',role:'Example: Parent of 3rd Std Student',quote:'The small batches and individual attention are what we appreciate most.',approved:false,demo:true},
 {name:'Sample Student 2',role:'Example: 8th Std Student',quote:'The doubt-solving sessions help me understand concepts at my own pace.',approved:false,demo:true},
 {name:'Sample Parent 3',role:'Example: Parent of 5th Std Student',quote:'The structured lessons and weekly assessments help us follow our child’s progress.',approved:false,demo:true},
];
