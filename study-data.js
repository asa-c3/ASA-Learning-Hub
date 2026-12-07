const stageNames={english:['Introduction and Recognition','Learning and Practice','Picture-Based Learning','Activity Time','Quick Assessment'],math:['Introduction and Recognition','Learning and Practice','Picture-Based Learning','Activity Time','Quick Assessment'],health:['Introduction and Recognition','Learning and Practice','Picture-Based Learning','Activity Time','Quick Assessment'],bengali:['পাঠ পরিচিতি','শব্দ শেখা ও অনুশীলন','ছবি দেখে শেখা','অনুশীলন','ঝটপট মূল্যায়ন']};
const makeQA=(subject,title,stage)=>{
 const T=title;
 if(subject==='bengali'){const sets=[[[`স্বরবর্ণ কাকে বলে?`,`যে বর্ণ অন্য বর্ণের সাহায্য ছাড়া উচ্চারিত হয়।`],[`ব্যঞ্জনবর্ণ কাকে বলে?`,`যে বর্ণ উচ্চারণে স্বরবর্ণের সাহায্য লাগে।`],[`একটি স্বরবর্ণ লেখো।`,`অ।`],[`একটি ব্যঞ্জনবর্ণ লেখো।`,`ক।`],[`বর্ণ দিয়ে কী তৈরি হয়?`,`শব্দ।`]],[[`ক দিয়ে একটি শব্দ লেখো।`,`কলম।`],[`ম দিয়ে একটি শব্দ লেখো।`,`মাছ।`],[`ব দিয়ে একটি শব্দ লেখো।`,`বই।`],[`ফ দিয়ে একটি শব্দ লেখো।`,`ফল।`],[`স দিয়ে একটি শব্দ লেখো।`,`সাপ।`]],[[`ছবি দেখে একটি ফলের নাম বলো।`,`আম।`],[`ছবি দেখে একটি প্রাণীর নাম বলো।`,`বিড়াল।`],[`বইয়ের প্রথম বর্ণ কী?`,`ব।`],[`মাছ শব্দের প্রথম বর্ণ কী?`,`ম।`],[`কলম শব্দের প্রথম বর্ণ কী?`,`ক।`]],[[`অ দিয়ে একটি শব্দ লেখো।`,`অজগর।`],[`আ দিয়ে একটি শব্দ লেখো।`,`আম।`],[`ই দিয়ে একটি শব্দ লেখো।`,`ইট।`],[`উ দিয়ে একটি শব্দ লেখো।`,`উট।`],[`এ দিয়ে একটি শব্দ লেখো।`,`এক।`]],[[`বাংলা বর্ণমালায় স্বরবর্ণ ও ব্যঞ্জনবর্ণ আছে কি?`,`হ্যাঁ।`],[`কোনটি স্বরবর্ণ: অ না ক?`,`অ।`],[`কোনটি ব্যঞ্জনবর্ণ: আ না ম?`,`ম।`],[`বর্ণ সাজিয়ে কী গঠন করা যায়?`,`শব্দ।`],[`শব্দ দিয়ে কী তৈরি হয়?`,`বাক্য।`]]];return sets[stage];}
 if(subject==='health'){
  const sets=[
   [[`What do we learn about in ${T.toLowerCase()}?`,`We learn the basic idea and its importance.`],[`Why is ${T.toLowerCase()} useful?`,`It helps us develop healthy habits and physical skills.`],[`Should we follow the teacher's instructions?`,`Yes.`],[`Should we practise in a safe place?`,`Yes.`],[`Should we respect and help others?`,`Yes.`]],
   [[`Name one good habit related to ${T.toLowerCase()}.`,`Practise carefully and regularly.`],[`Should we do the activity gently?`,`Yes.`],[`Should we follow safety rules?`,`Yes.`],[`Can practice improve our skills?`,`Yes.`],[`Should we stop if we feel discomfort?`,`Yes.`]],
   [[`What can you identify in a picture about ${T.toLowerCase()}?`,`The people and the activity being shown.`],[`What are the children practising?`,`A healthy physical or learning activity.`],[`Should children work together?`,`Yes.`],[`Which quality does teamwork develop?`,`Cooperation.`],[`What should we remember during the activity?`,`Stay safe and follow instructions.`]],
   [[`Can you demonstrate one simple activity related to ${T.toLowerCase()}?`,`Yes, under the teacher's guidance.`],[`Should you begin carefully?`,`Yes.`],[`Should you keep enough space around you?`,`Yes.`],[`Should you use suitable equipment when needed?`,`Yes.`],[`Should you encourage your classmates?`,`Yes.`]],
   [[`Good habits help us stay ______.`,`Healthy.`],[`We should follow safety ______.`,`Rules.`],[`We should listen to our ______.`,`Teacher.`],[`Teamwork means working ______.`,`Together.`],[`We should practise ______.`,`Carefully.`]]
  ]; return sets[stage];
 }
 if(subject==='math'){
  const n=title.toLowerCase();let examples=[['Which is bigger: 8 or 3?','8.'],['Which is smaller: 4 or 9?','4.'],['How can we compare two objects?','Look at their size, length or number.'],['What does “big” mean?','Having a greater size.'],['What does “small” mean?','Having a lesser size.']];
  if(n.includes('heavy'))examples=[['Which is heavier: a stone or a feather?','A stone.'],['Which is lighter: an empty box or a full box?','An empty box.'],['What do we compare in this lesson?','The weight of objects.'],['Can two objects have different weights?','Yes.'],['Name one heavy object.','A school bag filled with books.']];
  else if(n.includes('long')||n.includes('short'))examples=[['Which is longer: a ruler or an eraser?','A ruler.'],['Which is shorter: a pencil or a classroom door?','A pencil.'],['What do we compare?','The length of objects.'],['Can we measure length with a ruler?','Yes.'],['What does short mean?','Having less length.']];
  else if(n.includes('line'))examples=[['What is a straight line?','A line that does not bend.'],['What is a curved line?','A line that bends.'],['Name an object with a straight edge.','A ruler.'],['Can a road be curved?','Yes.'],['Which line has no bend?','A straight line.']];
  else if(n.includes('shape'))examples=[['How many sides does a triangle have?','Three.'],['How many sides does a square have?','Four.'],['Which shape is round?','A circle.'],['Name a shape with four equal sides.','A square.'],['What comes next: circle, square, circle, square, ___?','Circle.']];
  else if(n.includes('count'))examples=[['Count 3 apples and 2 apples. How many apples?','5 apples.'],['How many fingers are on one hand?','5.'],['What do we do when counting objects?','Count each object once.'],['Count: 1, 2, 3, __.','4.'],['Why do we use pictures in counting?','Pictures help us see and count objects.']];
  else if(n.includes('addition'))examples=[['What is 2 + 3?','5.'],['What is 4 + 1?','5.'],['What does addition mean?','Putting numbers together.'],['What is 5 + 2?','7.'],['Which sign is used for addition?','+']];
  else if(n.includes('subtraction'))examples=[['What is 5 − 2?','3.'],['What is 7 − 1?','6.'],['What does subtraction mean?','Taking away.'],['What is 4 − 4?','0.'],['Which sign is used for subtraction?','−']];
  else if(n.includes('tens'))examples=[['How many ones make one ten?','10.'],['What is the tens digit in 34?','3.'],['What is the ones digit in 34?','4.'],['How many tens are in 50?','5.'],['Write 2 tens and 6 ones as a number.','26.']];
  else if(n.includes('number names'))examples=[['What is the number name of 5?','Five.'],['What is the number name of 10?','Ten.'],['What number is “twelve”?','12.'],['How do we write “twenty”?','20.'],['What is the number name of 7?','Seven.']];
  else if(n.includes('before'))examples=[['What comes before 8?','7.'],['What comes after 12?','13.'],['What number is between 5 and 7?','6.'],['What comes before 20?','19.'],['What comes after 29?','30.']];
  else if(n.includes('ascending'))examples=[['Arrange 2, 1, 3 in ascending order.','1, 2, 3.'],['Arrange 5, 3, 4 in descending order.','5, 4, 3.'],['What is ascending order?','Smallest to largest.'],['What is descending order?','Largest to smallest.'],['Which comes first in ascending order: 6 or 9?','6.']];
  else if(n.includes('numbers'))examples=[['What number comes after 9?','10.'],['What number comes before 15?','14.'],['How many digits are in 25?','Two.'],['What number comes between 31 and 33?','32.'],['Count forward: 6, 7, 8, __.','9.']];
  return examples;
 }
 if(subject==='english'){
  if(T.includes('Letters')||T.includes('Alphabet'))return [['Which letter comes after A?','B.'],['Which letter comes before D?','C.'],['What is the small letter of B?','b.'],['Name the first letter of the alphabet.','A.'],['How many letters are in the English alphabet?','26.']];
  if(T.includes('Vowels'))return [['Name the five vowels.','A, E, I, O, U.'],['Is B a vowel or consonant?','Consonant.'],['Which vowel comes after A?','E.'],['How many vowels are there?','Five.'],['Is O a vowel?','Yes.']];
  if(T.includes('Phonics'))return [['What does phonics help us learn?','Letter sounds.'],['What sound does “b” begin with in “ball”?','/b/.'],['Which word begins with /m/?','Moon.'],['Do letters have sounds?','Yes.'],['What begins with the sound /s/?','Sun.']];
  if(T.includes('Words'))return [['Make a word with c-a-t.','Cat.'],['Which word names an animal: pen or dog?','Dog.'],['How many letters are in “sun”?','Three.'],['Complete: b__k.','Book.'],['Name a three-letter word.','Pen.']];
  if(T.includes('Picture'))return [['What should we do first when reading a picture?','Look carefully.'],['What can a picture tell us?','A story or information.'],['Name one thing you can see in a garden.','A flower.'],['Can pictures help us learn words?','Yes.'],['Describe one object in a picture.','Answers may vary.']];
  if(T.includes('Colours'))return [['What colour is the sky on a clear day?','Blue.'],['What colour is a ripe banana?','Yellow.'],['Name a round shape.','Circle.'],['How many sides has a triangle?','Three.'],['What colour are many leaves?','Green.']];
  if(T.includes('Fruits'))return [['Name one fruit.','Apple.'],['Which fruit is yellow and long?','Banana.'],['Name one vegetable.','Carrot.'],['Should we wash fruits before eating?','Yes.'],['Which vegetable is leafy?','Spinach.']];
  if(T.includes('Animals'))return [['Which animal gives us milk?','Cow.'],['Which bird can mimic sounds?','Parrot.'],['Where does a fish live?','In water.'],['Name an animal that guards a house.','Dog.'],['Which bird is known for its beautiful tail?','Peacock.']];
  if(T.includes('Days'))return [['Which day comes after Monday?','Tuesday.'],['Which day comes before Sunday?','Saturday.'],['How many days are in a week?','Seven.'],['What is the first day of the school week for many schools?','Monday.'],['Which day comes after Friday?','Saturday.']];
  if(T.includes('Action'))return [['What is an action word?','A word that tells what someone does.'],['Give an action word.','Run.'],['What is the action in “I jump”?','Jump.'],['Choose the action word: red / eat.','Eat.'],['What do we do with a book?','Read.']];
  if(T.includes('Myself'))return [['What is your name?','My name is ____.'],['How old are you?','I am ____ years old.'],['Name one family member.','Mother / father / sister / brother.'],['Should we love and respect our family?','Yes.'],['What is your school called?','Answers may vary.']];
  if(T.includes('Sentences'))return [['Complete: This is __ apple.','an.'],['Arrange: am / I / happy.','I am happy.'],['What do we use at the end of a statement?','A full stop.'],['Make a sentence with “book”.','This is my book.'],['How do we greet someone in the morning?','Good morning.']];
  if(T.includes('Rhymes'))return [['What is a rhyme?','A poem or verse with a musical pattern.'],['What should we do while listening to a story?','Listen carefully.'],['Who are the characters in a story?','The people or animals in it.'],['What can a story teach us?','A lesson or value.'],['Can we retell a story in our own words?','Yes.']];
  if(T.includes('Pre-writing'))return [['Which strokes help us prepare for writing?','Standing, sleeping, slanting and curved strokes.'],['Should we hold a pencil comfortably?','Yes.'],['Can we trace a straight line?','Yes.'],['Should we sit properly while writing?','Yes.'],['What do we use to write?','A pencil or pen.']];
  return [['What do we learn in this topic?','New English words and skills.'],['Should we listen carefully?','Yes.'],['Can we practise speaking aloud?','Yes.'],['Should we write neatly?','Yes.'],['What helps us improve?','Regular practice.']];
 }
 return [];
};
const mkStages=(sub,title,img)=>stageNames[sub].map((name,i)=>({title:name,image:img,qa:makeQA(sub,title,i)}));
const build=(sub,name,heading,note,titles,img,intros={})=>({name,heading,note,topics:titles.map((title,i)=>{const topicImg=sub==='math'?`math-${String(i+1).padStart(2,'0')}.jpg`:`${sub}-${String(i+1).padStart(2,'0')}.svg`;return {title,intro:intros[title]||`Learn ${title.toLowerCase()} through a short introduction, guided practice, picture observation and a quick assessment.`,image:topicImg,stages:mkStages(sub,title,topicImg)}})});
const english=['Pre-writing Strokes','Capital and Small Letters A–Z','Alphabet Recognition','Vowels and Consonants','Phonics and Letter Sounds','Simple Words and Word Formation','Picture Reading','Colours and Shapes','Fruits and Vegetables','Animals and Birds','Days of the Week','Action Words','Myself and My Family','Simple Sentences and Conversations','Rhymes, Stories and Comprehension'];
const math=['Pre-Number Concepts — Big and Small','Heavy and Light','Long and Short','Straight and Curved Lines','Shapes and Patterns','Counting Objects Through Pictures','Numbers 1–10','Numbers 11–20','Numbers 21–50','Numbers 51–99','Number Names','Before, After and Between Numbers','Ascending and Descending Order','Tens and Ones — Place Value','Simple Addition','Simple Subtraction'];
const health=['Patriotism, Kanyashree and Bratachari','Sitting Postures and Correct Sitting Habits','Standing Postures and Correct Standing Habits','Walking and Running Postures','Speed, Balance and Coordination','Jumping, Catching and Throwing','Healthy Eating Habits and Good Posture','Gymnastics, Yoga and Free-Hand Exercises','Rhythmic Exercises, Recreational Games and Good Habits','Handwriting, Drawing, Value Education and Road Safety'];
const bengali=['স্বরবর্ণ ও ব্যঞ্জনবর্ণ দিয়ে শব্দ গঠন'];
window.ASA_STUDY={english:build('english','English','English Topics','Amar Boi Parts 1–3 · 15 topics',english,'english-learning.svg'),math:build('math','Mathematics','Mathematics Topics','Amar Boi Parts 1–3 · 16 topics',math,'math-learning.svg'),health:build('health','Health & Physical Education','Health & Physical Education Topics','10 topics · 5 learning stages per topic',health,'health-learning.svg'),bengali:build('bengali','বাংলা','বাংলা বিষয়','আমার বই · উপলব্ধ পাঠের বিষয়বস্তু',bengali,'bengali-learning.svg')};

// Demonstration update: complete visual lesson for Mathematics Topic 1.
(() => {
  const topic = window.ASA_STUDY.math.topics[0];
  topic.title = 'Pre-Number Concepts — Big and Small';
  topic.intro = 'Look carefully at the pictures. Compare two objects and identify which one is big and which one is small.';
  topic.image = 'math-big-small.png';
  topic.stages = [
    {title:'Introduction and Recognition', image:'math-big-small.png', qa:[
      ['Which ball is bigger in the picture?','The red ball.'],
      ['Which ball is smaller?','The blue ball.'],
      ['Which is bigger, the tree or the plant?','The tree.'],
      ['Which is smaller, the backpack or the pencil case?','The pencil case.'],
      ['Which animal is bigger, the elephant or the rabbit?','The elephant.']
    ]},
    {title:'Learning and Practice', image:'math-big-small.png', qa:[
      ['A big ball and a small ball are shown. Which one takes up more space?','The big ball.'],
      ['Is the sapling bigger or smaller than the tree?','Smaller.'],
      ['Is the pencil case bigger or smaller than the backpack?','Smaller.'],
      ['Is the rabbit bigger or smaller than the elephant?','Smaller.'],
      ['Which word describes the red ball: big or small?','Big.']
    ]},
    {title:'Picture-Based Learning', image:'math-big-small.png', qa:[
      ['Point to the big ball.','The red ball.'],
      ['Point to the small ball.','The blue ball.'],
      ['Find the small plant beside the tree.','The sapling on the right.'],
      ['Find the smaller school item.','The pencil case.'],
      ['Find the smaller animal.','The rabbit.']
    ]},
    {title:'Activity Time', image:'math-big-small.png', qa:[
      ['Draw one big circle and one small circle.','Activity: learner draws both circles.'],
      ['Look around and name one big object.','Answers may vary.'],
      ['Look around and name one small object.','Answers may vary.'],
      ['Show a big book and a small pencil. Which is bigger?','The book.'],
      ['Arrange two objects from small to big.','Place the smaller object first, then the bigger object.']
    ]},
    {title:'Quick Assessment', image:'math-big-small.png', qa:[
      ['The elephant is ______ than the rabbit.','Bigger.'],
      ['The pencil case is ______ than the backpack.','Smaller.'],
      ['The tree is ______ than the sapling.','Bigger.'],
      ['Which ball is small?','The blue ball.'],
      ['What are the two words we learned?','Big and small.']
    ]}
  ];
})();
