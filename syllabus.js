// NTA JEE Main 2027, Paper 1. "#"subject, "="chapter, "Topic: subtopic|subtopic"
const RAW=`
#Physics
=P1 Units and Measurements
Units: Units of measurement|Systems of units|SI units|Fundamental and derived units
Measurement: Least count|Significant figures|Errors
Dimensions: Dimensions of physical quantities|Dimensional analysis|Applications
=P2 Kinematics
Straight line: Frame of reference|Motion in a straight line|Speed and velocity|Uniform and non-uniform motion|Average speed|Instantaneous velocity|Uniformly accelerated motion|Velocity–time graph|Position–time graph|Accelerated-motion relations|Relative velocity
Plane: Motion in a plane|Projectile motion|Uniform circular motion
=P3 Laws of Motion
Newton’s laws: Force and inertia|First law|Momentum|Second law|Impulse|Third law
Momentum and equilibrium: Conservation of linear momentum|Applications|Equilibrium of concurrent forces
Friction: Static|Kinetic|Laws of friction|Rolling
Circular dynamics: Centripetal force|Applications|Level circular road|Banked road
=P4 Work, Energy and Power
Work and energy: Work by constant force|Work by variable force|Kinetic energy|Potential energy|Work–energy theorem|Power
Conservation: Spring potential energy|Conservation of mechanical energy|Conservative and non-conservative forces|Vertical circle
Collisions: Elastic (1D, 2D)|Inelastic (1D, 2D)
=P5 Rotational Motion
Basics: Centre of mass of two particles|Centre of mass of a rigid body|Rotational concepts|Moment of force|Torque|Angular momentum|Conservation of angular momentum and applications
Moment of inertia: Moment of inertia|Radius of gyration|Values for simple objects|Parallel axes theorem|Perpendicular axes theorem|Applications
Rigid bodies: Equilibrium|Rotation|Equations of rotational motion|Linear vs rotational motion
=P6 Gravitation
Gravity: Universal law|Acceleration due to gravity|Variation with altitude|Variation with depth|Kepler’s laws
Energy and satellites: Potential energy|Gravitational potential|Escape velocity|Satellite motion|Orbital velocity|Time period|Satellite energy
=P7 Properties of Solids and Liquids
Elasticity: Elastic behaviour|Stress–strain|Hooke’s law|Young’s modulus|Bulk modulus|Modulus of rigidity
Fluids: Pressure of a fluid column|Pascal’s law and applications|Effect of gravity on pressure|Viscosity|Stokes’ law|Terminal velocity|Streamline flow|Turbulent flow|Critical velocity|Bernoulli’s principle and applications
Surface tension: Surface energy|Surface tension|Angle of contact|Excess pressure|Drops|Bubbles|Capillary rise
Thermal: Heat|Temperature|Thermal expansion|Specific heat capacity|Calorimetry|Change of state|Latent heat|Conduction|Convection|Radiation
=P8 Thermodynamics
Basics: Thermal equilibrium and temperature|Zeroth law|Heat|Work|Internal energy
Laws: First law|Isothermal processes|Adiabatic processes|Second law|Reversible processes|Irreversible processes
=P9 Kinetic Theory of Gases
Gases: Perfect gas equation|Work done compressing a gas
Kinetic theory: Assumptions|Pressure|Interpretation of temperature|RMS speed|Degrees of freedom|Equipartition of energy|Specific heats of gases|Mean free path|Avogadro’s number
=P10 Oscillations and Waves
Oscillations: Periodic motion|Time period|Frequency|Displacement as a function of time|Periodic functions
SHM: SHM and its equation|Phase|Spring, restoring force and force constant|Kinetic and potential energy|Simple pendulum time period
Waves: Wave motion|Longitudinal|Transverse|Wave speed|Progressive wave relation|Superposition|Reflection|Standing waves in strings|Organ pipes|Fundamental mode and harmonics|Beats
=P11 Electrostatics
Charges: Conservation|Coulomb’s law|Multiple charges|Superposition|Continuous distribution
Field: Point-charge field|Field lines|Electric dipole|Dipole field|Torque on a dipole
Gauss: Electric flux|Gauss’s law|Long straight wire|Infinite plane sheet|Thin spherical shell
Potential: Point charge|Dipole|System of charges|Potential difference|Equipotential surfaces|Energy of two charges|Energy of a dipole
Capacitance: Conductors and insulators|Dielectrics and polarisation|Capacitors and capacitance|Series and parallel|Parallel plate with and without dielectric|Stored energy
=P12 Current Electricity
Current and resistance: Drift velocity|Mobility|Relation with current|Ohm’s law|Resistance|Ohmic and non-ohmic I–V|Electrical energy and power|Resistivity and conductivity|Series and parallel resistors|Temperature dependence
Cells: Internal resistance|Potential difference and emf|Series and parallel cells
Circuits: Kirchhoff’s laws and applications|Wheatstone bridge|Metre bridge
=P13 Magnetic Effects of Current and Magnetism
Fields from currents: Biot–Savart law|Circular loop|Ampere’s law|Long straight wire|Solenoid
Forces: Moving charge in magnetic and electric fields|Force on a conductor|Parallel currents and the ampere|Torque on a current loop|Moving coil galvanometer|Sensitivity|Conversion to ammeter|Conversion to voltmeter
Magnetism: Current loop as dipole|Dipole moment|Bar magnet as solenoid|Field lines|Axial field|Perpendicular field|Torque on a magnetic dipole|Para-, dia- and ferromagnetic substances|Temperature effects
=P14 Electromagnetic Induction and AC
Induction: Faraday’s law|Induced emf and current|Lenz’s law|Eddy currents|Self inductance|Mutual inductance
AC: Alternating currents|Peak and RMS values|Reactance and impedance|LCR series circuit|Resonance|Power|Wattless current|AC generator|Transformer
=P15 Electromagnetic Waves
EM waves: Displacement current|Waves and characteristics|Transverse nature|Spectrum (radio, microwave, infrared, visible, ultraviolet, X-ray, gamma)|Applications
=P16 Optics
Ray optics: Reflection|Spherical mirrors|Mirror formula|Refraction at plane and spherical surfaces|Thin lens formula|Lens maker formula|Total internal reflection and applications|Magnification|Lens power|Thin lenses in contact|Prism
Instruments: Microscope|Reflecting telescope|Refracting telescope|Magnifying powers
Wave optics: Wavefront|Huygens’ principle|Reflection and refraction via Huygens|Young’s experiment|Fringe width|Coherent sources and sustained interference|Single-slit diffraction|Central maximum width
Polarisation: Plane-polarised light|Brewster’s law|Uses|Polaroid
=P17 Dual Nature of Matter and Radiation
Dual nature: Radiation|Photoelectric effect|Hertz and Lenard|Einstein’s equation|Particle nature of light|Matter waves|de Broglie relation
=P18 Atoms and Nuclei
Atoms: Alpha scattering|Rutherford model|Bohr model|Energy levels|Hydrogen spectrum
Nuclei: Composition and size|Atomic masses|Mass–energy relation|Mass defect|Binding energy per nucleon and variation|Fission|Fusion
=P19 Electronic Devices
Diodes: Semiconductors|Diode I–V characteristics|Rectifier|LED|Photodiode|Solar cell|Zener diode|Zener voltage regulator
Logic gates: OR|AND|NOT|NAND|NOR
=P20 Experimental Skills
Mechanics and properties: Vernier calipers|Screw gauge|Simple pendulum energy dissipation|Metre scale and moments|Young’s modulus of a wire|Surface tension and detergents|Viscosity by terminal velocity
Sound and heat: Resonance tube|Specific heat of a solid|Specific heat of a liquid
Electricity: Resistivity by metre bridge|Resistance by Ohm’s law|Galvanometer half deflection
Optics: Convex mirror focal length|Concave mirror focal length|Convex lens focal length|Prism deviation plot|Glass slab refractive index
Electronics: p-n diode characteristics|Zener breakdown characteristics|Identifying diode, LED, resistor, capacitor
#Chemistry
=C1 Some Basic Concepts
Foundations: Matter and its nature|Dalton’s theory|Atom, molecule, element, compound|Laws of chemical combination
Stoichiometry: Atomic and molecular masses|Mole concept|Molar mass|Percentage composition|Empirical and molecular formulae|Equations and stoichiometry
=C2 Atomic Structure
Models: Electromagnetic radiation|Photoelectric effect|Hydrogen spectrum|Bohr postulates|Electron energy and orbit radii|Limitations
Quantum: Dual nature of matter|de Broglie|Heisenberg|Quantum mechanics ideas|Quantum mechanical model|Orbitals as wave functions|ψ and ψ² with r for 1s, 2s|Principal, angular momentum and magnetic quantum numbers|Shapes of s, p, d|Spin quantum number
Configuration: Aufbau|Pauli|Hund|Electronic configurations|Half-filled and filled stability
=C3 Chemical Bonding
Approach: Kossel–Lewis|Ionic and covalent bonds
Ionic: Formation|Factors|Lattice enthalpy
Covalent: Electronegativity|Fajan’s rule|Dipole moment|VSEPR and shapes
VBT: Features|s, p, d hybridisation|Resonance
MOT: Features|LCAO|Bonding and antibonding orbitals|Sigma and pi bonds|Homonuclear diatomic configurations|Bond order|Bond length|Bond energy
Other: Metallic bonding|Hydrogen bonding and applications
=C4 Chemical Thermodynamics
Fundamentals: System and surroundings|Extensive and intensive properties|State functions|Entropy|Types of processes
First law: Work|Heat|Internal energy|Enthalpy|Heat capacity|Molar heat capacity|Hess’s law
Enthalpies: Bond dissociation|Combustion|Formation|Atomisation|Sublimation|Phase transition|Hydration|Ionisation|Solution
Second law: Spontaneity|ΔS of universe|ΔG of system|ΔG° and equilibrium constant
=C5 Solutions
Concentration: Molality|Molarity|Mole fraction|Percentage by volume and mass
Vapour pressure: Vapour pressure of solutions|Raoult’s law|Ideal and non-ideal solutions|Composition plots
Colligative properties: Lowering of vapour pressure|Freezing point depression|Boiling point elevation|Osmotic pressure|Molecular mass determination|Abnormal molar mass|van’t Hoff factor
=C6 Equilibrium
Physical: Dynamic equilibrium|Solid–liquid|Liquid–gas|Gas–gas|Solid–gas|Henry’s law|General characteristics
Chemical: Law of equilibrium|Kp and Kc|ΔG and ΔG°|Effect of concentration, pressure, temperature|Catalyst|Le Chatelier
Ionic: Weak and strong electrolytes|Ionisation|Arrhenius, Brønsted–Lowry, Lewis concepts|Acid–base equilibria and multistage ionisation|Ionisation constants|Ionisation of water|pH|Common ion effect|Salt hydrolysis and pH|Solubility and solubility products|Buffers
=C7 Redox Reactions and Electrochemistry
Redox: Oxidation and reduction|Redox reactions|Oxidation number and rules|Balancing
Conductance: Electrolytic and metallic conduction|Conductance|Molar conductivity and concentration|Kohlrausch’s law
Cells: Electrolytic and galvanic cells|Electrode types|Electrode and standard potentials|Half-cell and cell reactions|emf and measurement|Nernst equation|Cell potential and Gibbs energy|Dry cell|Lead accumulator|Fuel cells
=C8 Chemical Kinetics
Rates: Reaction rate|Concentration, temperature, pressure, catalyst factors|Elementary and complex reactions|Order and molecularity|Rate law|Rate constant and units
Rate equations and theory: Zero order (forms, half-life)|First order (forms, half-life)|Temperature effect|Arrhenius theory|Activation energy|Collision theory (no derivation)
=C9 Classification and Periodicity
Periodic table: Modern periodic law and table|s, p, d, f blocks
Trends: Atomic radii|Ionic radii|Ionisation enthalpy|Electron gain enthalpy|Valence|Oxidation states|Reactivity
=C10 p-Block Elements
Groups 13–18: Electronic configuration|Physical property trends|Chemical property trends|Unique behaviour of first elements
=C11 d- and f-Block Elements
Transition elements: Introduction|Configuration|Occurrence and characteristics
First-row trends: Physical properties|Ionisation enthalpy|Oxidation states|Atomic radii|Colour|Catalysis|Magnetism|Complex formation|Interstitial compounds|Alloys
Compounds: K₂Cr₂O₇ preparation, properties, uses|KMnO₄ preparation, properties, uses
Inner transition: Lanthanoid configuration|Lanthanoid oxidation states|Lanthanoid contraction|Actinoid configuration|Actinoid oxidation states
=C12 Coordination Compounds
Basics: Introduction|Werner’s theory|Ligands|Coordination number|Denticity|Chelation|IUPAC naming (mononuclear)|Isomerism
Bonding and uses: Valence bond approach|Crystal field theory|Colour|Magnetism|Qualitative analysis|Metal extraction|Biological systems
=C13 Purification and Characterisation
Purification: Crystallisation|Sublimation|Distillation|Differential extraction|Chromatography
Qualitative: Detecting N, S, P, halogens
Quantitative: Estimating C, H, N, halogens, S, P|Empirical and molecular formula calculations|Numerical problems
=C14 Basic Principles of Organic Chemistry
Structure: Tetravalency|Shapes and s, p hybridisation|Functional group classification|Halogen, O, N, S compounds|Homologous series
Isomerism and naming: Structural isomerism|Stereoisomerism|Trivial and IUPAC names
Intermediates: Homolytic and heterolytic fission|Free radicals|Carbocations|Carbanions|Stability of carbocations and radicals|Electrophiles and nucleophiles
Electronic effects: Inductive|Electromeric|Resonance|Hyperconjugation
Reaction types: Substitution|Addition|Elimination|Rearrangement
=C15 Hydrocarbons
General: Classification|Isomerism|IUPAC naming|Preparation|Properties and reactions
Alkanes: Sawhorse and Newman projections of ethane|Halogenation mechanism
Alkenes: Geometrical isomerism|Electrophilic addition|Adding H₂|Halogens|Water|Hydrogen halides (Markownikoff, peroxide effect)|Ozonolysis|Polymerisation
Alkynes: Acidic character|Adding H₂|Halogens|Water|Hydrogen halides|Polymerisation
Aromatics: Nomenclature|Benzene structure and aromaticity|Electrophilic substitution|Halogenation|Nitration|Friedel–Crafts alkylation|Friedel–Crafts acylation|Directive influence
=C16 Compounds Containing Halogens
Haloorganics: Preparation|Properties and reactions|C–X bond|Substitution mechanisms
Uses and environment: Chloroform|Iodoform|Freons|DDT
=C17 Compounds Containing Oxygen
General: Preparation|Properties|Reactions|Uses
Alcohols: Identifying 1°, 2°, 3°|Dehydration mechanism
Phenols: Acidity|Electrophilic substitution|Halogenation|Nitration|Sulphonation|Reimer–Tiemann
Ethers: Structure
Aldehydes and ketones: Carbonyl nature|Nucleophilic addition|Relative reactivity|HCN addition|NH₃ and derivatives|Grignard reagent|Oxidation|Wolff–Kishner|Clemmensen|α-hydrogen acidity|Aldol|Cannizzaro|Haloform|Distinguishing tests
Carboxylic acids: Acidic strength and factors
=C18 Compounds Containing Nitrogen
General: Preparation|Properties|Reactions|Uses
Amines: Nomenclature|Classification|Structure|Basic character|Identifying 1°, 2°, 3°
Diazonium salts: Importance in synthesis
=C19 Biomolecules
General: Introduction and importance
Carbohydrates: Classification|Aldoses and ketoses|Glucose|Fructose|Sucrose, lactose, maltose constituents
Proteins: α-amino acids|Peptide bond|Polypeptides|Primary, secondary, tertiary, quaternary structure|Denaturation|Enzymes
Others: Vitamin classification and functions|DNA and RNA constitution|Nucleic acid functions|Hormones
=C20 Practical Chemistry
Detection: N, S, halogens|Alcoholic and phenolic OH|Aldehyde and ketone|Carboxyl|Amino
Preparations: Mohr’s salt|Potash alum|Acetanilide|p-Nitroacetanilide|Aniline yellow|Iodoform
Titrations: Acids, bases, indicators|Oxalic acid vs KMnO₄|Mohr’s salt vs KMnO₄
Cations: Pb²⁺|Cu²⁺|Al³⁺|Fe³⁺|Zn²⁺|Ni²⁺|Ca²⁺|Ba²⁺|Mg²⁺|NH₄⁺
Anions (insoluble salts excluded): CO₃²⁻|S²⁻|SO₄²⁻|NO₃⁻|NO₂⁻|Cl⁻|Br⁻|I⁻
Experiments: Enthalpy of CuSO₄ solution|Neutralisation enthalpy|Lyophilic and lyophobic sols|Iodide–H₂O₂ kinetics
#Mathematics
=M1 Sets, Relations and Functions
Sets: Sets and their representation|Union|Intersection|Complement|Algebraic properties|Power set
Relations and functions: Relations|Types of relations|Equivalence relations|Functions|One-one|Into|Onto|Composition
=M2 Complex Numbers and Quadratic Equations
Complex numbers: Ordered pairs of reals|a + ib form|Representation in a plane|Argand diagram|Algebra|Modulus|Argument (amplitude)
Quadratics: Solutions in real and complex number systems|Roots–coefficients relations|Nature of roots|Forming equations from roots
=M3 Matrices and Determinants
Matrices: Matrices|Algebra|Types
Determinants: Determinants and matrices of order 2 and 3|Evaluation|Area of triangles
Applications: Adjoint|Inverse|Test of consistency|Solving linear equations in 2 or 3 variables
=M4 Permutations and Combinations
Counting: Fundamental principle|Permutations|Combinations|Meaning of P(n, r)|Meaning of C(n, r)|Simple applications
=M5 Binomial Theorem
Binomial theorem: Positive integral index|General term|Middle term|Simple applications
=M6 Sequence and Series
Progressions: Arithmetic|Geometric
Means: Inserting arithmetic means|Inserting geometric means|Relation between A.M. and G.M.
=M7 Limit, Continuity and Differentiability
Functions: Real-valued|Algebra of functions|Polynomial|Rational|Trigonometric|Logarithmic|Exponential|Inverse|Graphs of simple functions
Foundations: Limits|Continuity|Differentiability
Differentiation: Sum|Difference|Product|Quotient|Trigonometric|Inverse trigonometric|Logarithmic|Exponential|Composite|Implicit|Derivatives up to order two
Applications: Rate of change|Increasing and decreasing functions|Maxima and minima (one variable)
=M8 Integral Calculus
Indefinite integrals: Anti-derivative|Algebraic|Trigonometric|Exponential|Logarithmic
Methods: Substitution|Parts|Partial fractions|Trigonometric identities
Standard forms: ∫dx/(x²+a²)|∫dx/√(x²±a²)|∫dx/(a²−x²)|∫dx/√(a²−x²)|∫dx/(ax²+bx+c)|∫dx/√(ax²+bx+c)|∫(px+q)dx/(ax²+bx+c)|∫(px+q)dx/√(ax²+bx+c)|∫√(a²±x²)dx|∫√(x²−a²)dx
Definite integrals: Fundamental theorem of calculus|Properties|Evaluation|Areas bounded by simple curves in standard forms
=M9 Differential Equations
Basics: Ordinary differential equations|Order|Degree
Solutions: Separation of variables|Homogeneous equations|Linear: dy/dx + p(x)y = q(x)
=M10 Coordinate Geometry
Basics: Cartesian coordinates|Distance formula|Section formula|Locus and its equation|Slope|Parallel lines|Perpendicular lines|Intercepts
Straight line: Forms of equations|Intersection|Angle between lines|Concurrence of three lines|Distance of a point from a line|Centroid|Orthocentre|Circumcentre
Circle: Standard form|General form|Radius and centre|Diameter-endpoint form|Intersection of a line with an origin-centred circle
Conics: Sections of conics|Parabola|Ellipse|Hyperbola
=M11 Three Dimensional Geometry
Points: Coordinates in space|Distance|Section formula
Lines: Direction ratios|Direction cosines|Angle between intersecting lines|Equation of a line|Skew lines|Shortest distance and its equation
=M12 Vector Algebra
Vectors: Vectors and scalars|Addition|Components in 2D|Components in 3D|Scalar product|Vector product
=M13 Statistics and Probability
Statistics: Measures of dispersion|Mean|Median|Mode (grouped and ungrouped)|Standard deviation|Variance|Mean deviation
Probability: Probability of an event|Addition theorem|Multiplication theorem|Bayes’ theorem|Distribution of a random variable
=M14 Trigonometry
Trigonometry: Identities|Trigonometric functions|Inverse trigonometric functions|Their properties
`;
const SYLLABUS=[];
RAW.trim().split('\n').forEach(l=>{
 if(l[0]=='#')SYLLABUS.push({name:l.slice(1),chapters:[]});
 else if(l[0]=='='){const [c,...n]=l.slice(1).split(' ');SYLLABUS.at(-1).chapters.push({code:c,name:n.join(' '),topics:[]});}
 else{const i=l.indexOf(': '),ch=SYLLABUS.at(-1).chapters.at(-1),t=l.slice(0,i);
  ch.topics.push({name:t,items:l.slice(i+2).split('|').map(x=>({id:ch.code+'/'+t+'/'+x,name:x}))});}
});
