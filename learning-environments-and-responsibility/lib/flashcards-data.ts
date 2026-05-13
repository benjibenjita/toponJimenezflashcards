export interface Flashcard {
  id: number
  front: string
  back: string
  category: string
}

export const flashcards: Flashcard[] = [
  {
    id: 1,
    front: "What are the three types of learning environments in the Hezemans and Ritzen model?",
    back: "1. Task-based, 2. Problem-based, and 3. Situation-based",
    category: "Core Concepts"
  },
  {
    id: 2,
    front: "What are the four characteristics used to define and differentiate these environments?",
    back: "1. Starting point (Task/Problem/Situation), 2. Aim, 3. Approach (Level), and 4. Justification of results",
    category: "Core Concepts"
  },
  {
    id: 3,
    front: "Compare the Approach Level for each environment type.",
    back: "• Task-based: Operational\n• Problem-based: Tactical\n• Situation-based: Strategic",
    category: "Environment Types"
  },
  {
    id: 4,
    front: "In the model, what is the Starting Point for a Situation-based environment?",
    back: "A situation specific to the profession, focusing on improving the totality of current circumstances.",
    category: "Environment Types"
  },
  {
    id: 5,
    front: "How is \"progress\" built into a curriculum using this model?",
    back: "By moving students from mostly task-based environments (Year 1) toward more complex situation-based environments in later years.",
    category: "Curriculum Design"
  },
  {
    id: 6,
    front: "How can a first-year student participate in a Situation-based environment?",
    back: "By collaborating with senior students and taking on a specific professional role, such as a \"junior\" or \"assistant\".",
    category: "Student Roles"
  },
  {
    id: 7,
    front: "What is the ultimate goal for graduates according to the labor market's needs?",
    back: "To become \"starting professionals\" who are aware of the professional field, rather than just subject specialists.",
    category: "Goals"
  },
  {
    id: 8,
    front: "Beyond the student, who else develops competencies in these environments?",
    back: "The tutors (program development) and the professionals in the field.",
    category: "Stakeholders"
  },
  {
    id: 9,
    front: "Define the core of Student Responsibility in this model.",
    back: "Being responsible for their own learning process and determining what they need to achieve their personal goals.",
    category: "Responsibilities"
  },
  {
    id: 10,
    front: "What is the Tutor's primary responsibility when creating assignments?",
    back: "To formulate the assignment and develop the environment, approaching the student as an aspiring practitioner, not in a \"school-like\" fashion.",
    category: "Responsibilities"
  },
  {
    id: 11,
    front: "What two areas must a tutor develop expertise in?",
    back: "1. Development/implementation of the educational programme\n2. The specific professional field the programme directs",
    category: "Responsibilities"
  },
  {
    id: 12,
    front: "What is the Professional Field's role in defining program content?",
    back: "Formulating/validating the professional profile (tasks, job functions, competencies) and the educational profile.",
    category: "Responsibilities"
  },
  {
    id: 13,
    front: "In the e-commerce case study, what was the specific student task?",
    back: "To write a business plan for a real e-commerce activity for a company that commissioned the project.",
    category: "Case Study"
  },
  {
    id: 14,
    front: "What were the two most important principles for the e-commerce learning environment?",
    back: "1. Professional practice provides the design model\n2. ICT use makes e-learning and interaction possible",
    category: "Case Study"
  },
  {
    id: 15,
    front: "List the five competencies identified by professionals in the e-commerce module.",
    back: "1. Business creativity\n2. Co-operation\n3. Market sensitivity\n4. Problem analysis/judgement\n5. Communication",
    category: "Competencies"
  },
  {
    id: 16,
    front: "Who assessed the students in the e-commerce learning environment?",
    back: "The project supervisor (tutor), the commissioning party (field), and the team-mates (students).",
    category: "Assessment"
  },
  {
    id: 17,
    front: "How is student competence development linked to work experience?",
    back: "Through a Personal Development Plan (PDP) created by the student.",
    category: "Development"
  },
  {
    id: 18,
    front: "What is the difference between assessing expertise vs. competence in the final evaluation?",
    back: "Expertise is tested via the product (business plan); Competence is assessed via the evidence provided within that plan.",
    category: "Assessment"
  },
  {
    id: 19,
    front: "What does a \"Strategic Approach\" imply in the e-commerce module?",
    back: "That innovation is based on or shows evidence of well-thought-out policy.",
    category: "Environment Types"
  },
  {
    id: 20,
    front: "What is the main benefit of the 'Learning Environments and Responsibility' model for curricula?",
    back: "It provides a framework to design programs where students gradually take more responsibility as junior professionals.",
    category: "Benefits"
  }
]

export const categories = [...new Set(flashcards.map(card => card.category))]
