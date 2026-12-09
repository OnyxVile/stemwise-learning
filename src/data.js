// Original explanations/questions only. Teachers should review before classroom use.
export const books = [
  { id: 'bio11', grade: '11', title: 'Biology', chapters: [
    { id: 'cell', title: 'Cell structure', cards: [
      ['What does the nucleus do?', 'Holds DNA and controls the cell’s activities.'],
      ['Which organelle makes most of the cell’s ATP?', 'The mitochondrion.'],
      ['What is photosynthesis’s site in plant cells?', 'The chloroplast.'],
      ['What does the cell membrane do?', 'Controls what enters and leaves the cell.'],
      ['What is the role of the large central vacuole?', 'Stores water and keeps the cell firm.'] ] } ] },
  { id: 'chem11', grade: '11', title: 'Chemistry', chapters: [
    { id: 'pt', title: 'Periodic table', cards: [
      ['What is atomic number?', 'The number of protons in an atom.'],
      ['Which group are the noble gases?', 'Group 18.'],
      ['What do elements in the same group share?', 'Similar chemical properties (same valence electrons).'],
      ['Is sodium a metal or nonmetal?', 'A metal (alkali metal, group 1).'] ] } ] },
  { id: 'phys11', grade: '11', title: 'Physics', chapters: [
    { id: 'vec', title: 'Vectors', cards: [
      ['Magnitude of vector (x, y)?', '√(x² + y²)'],
      ['Direction angle of (x, y)?', 'θ = atan2(y, x)'],
      ['How do you add two vectors?', 'Add their components: (x₁+x₂, y₁+y₂).'],
      ['What is a scalar?', 'A quantity with magnitude only, e.g. mass or speed.'] ] } ] }
]
export const organelles = [
  { id: 'wall', name: 'Cell wall', fn: 'Rigid outer layer of plant cells that gives shape and support.' },
  { id: 'membrane', name: 'Cell membrane', fn: 'Thin boundary that controls which substances enter and leave.' },
  { id: 'nucleus', name: 'Nucleus', fn: 'Contains DNA and directs growth, repair and reproduction.' },
  { id: 'vacuole', name: 'Central vacuole', fn: 'Stores water and nutrients and keeps the cell firm.' },
  { id: 'chloroplast', name: 'Chloroplast', fn: 'Uses light to make glucose by photosynthesis.' },
  { id: 'mito', name: 'Mitochondrion', fn: 'Releases energy from glucose as ATP (cellular respiration).' }
]
