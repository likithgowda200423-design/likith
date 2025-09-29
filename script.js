// Global variables
let currentSectionIndex = 0;
const totalSections = chemistryData.sections.length;
let userProgress = {};

// Initialize the application when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    // Set up navigation buttons
    setupNavigation();
    
    // Create section navigation buttons
    createSectionNav();
    
    // Load the first section
    loadSection(currentSectionIndex);
    
    // Set up event listeners for accessibility controls
    setupAccessibilityControls();
    
    // Initialize the progress tracker
    initializeProgressTracker();
    
    // Set up footer links
    setupFooterLinks();
}

// Set up navigation buttons
function setupNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.addEventListener('click', function() {
        if (currentSectionIndex > 0) {
            currentSectionIndex--;
            loadSection(currentSectionIndex);
            updateNavigationButtons();
            updateProgressTracker();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (currentSectionIndex < totalSections - 1) {
            currentSectionIndex++;
            loadSection(currentSectionIndex);
            updateNavigationButtons();
            updateProgressTracker();
        }
    });
}

// Create section navigation buttons
function createSectionNav() {
    const sectionNav = document.getElementById('sectionNav');
    
    chemistryData.sections.forEach((section, index) => {
        const button = document.createElement('button');
        button.className = 'section-button';
        button.textContent = section.title;
        button.dataset.index = index;
        
        button.addEventListener('click', function() {
            currentSectionIndex = parseInt(this.dataset.index);
            loadSection(currentSectionIndex);
            updateNavigationButtons();
            updateProgressTracker();
        });
        
        sectionNav.appendChild(button);
    });
}

// Load a specific section
function loadSection(index) {
    const mainContent = document.getElementById('mainContent');
    const section = chemistryData.sections[index];
    
    // Update section navigation buttons
    updateSectionNavButtons(index);
    
    // Clear previous content
    mainContent.innerHTML = '';
    
    // Create section header
    const sectionHeader = document.createElement('div');
    sectionHeader.className = 'section-header';
    
    const sectionTitle = document.createElement('h2');
    sectionTitle.className = 'section-title';
    sectionTitle.textContent = section.title;
    
    const sectionSummary = document.createElement('p');
    sectionSummary.className = 'section-summary';
    sectionSummary.textContent = section.summary;
    
    sectionHeader.appendChild(sectionTitle);
    sectionHeader.appendChild(sectionSummary);
    mainContent.appendChild(sectionHeader);
    
    // Add key concepts
    if (section.keyConcepts && section.keyConcepts.length > 0) {
        const keyConcepts = document.createElement('div');
        keyConcepts.className = 'key-concepts';
        
        const conceptsTitle = document.createElement('h3');
        conceptsTitle.textContent = 'Key Concepts';
        keyConcepts.appendChild(conceptsTitle);
        
        section.keyConcepts.forEach(concept => {
            const conceptCard = createConceptCard(concept);
            keyConcepts.appendChild(conceptCard);
        });
        
        mainContent.appendChild(keyConcepts);
    }
    
    // Add visual elements
    if (section.visualElements && section.visualElements.length > 0) {
        const visualElements = document.createElement('div');
        visualElements.className = 'visual-elements';
        
        const visualTitle = document.createElement('h3');
        visualTitle.textContent = 'Visual Elements';
        visualElements.appendChild(visualTitle);
        
        section.visualElements.forEach(visual => {
            const visualCard = createVisualCard(visual);
            visualElements.appendChild(visualCard);
        });
        
        mainContent.appendChild(visualElements);
    }
    
    // Add theorems
    if (section.theorems && section.theorems.length > 0) {
        const theorems = document.createElement('div');
        theorems.className = 'theorems';
        
        const theoremsTitle = document.createElement('h3');
        theoremsTitle.textContent = 'Theorems';
        theorems.appendChild(theoremsTitle);
        
        section.theorems.forEach(theorem => {
            const theoremCard = createTheoremCard(theorem);
            theorems.appendChild(theoremCard);
        });
        
        mainContent.appendChild(theorems);
    }
    
    // Add examples
    if (section.examples && section.examples.length > 0) {
        const examples = document.createElement('div');
        examples.className = 'examples';
        
        const examplesTitle = document.createElement('h3');
        examplesTitle.textContent = 'Examples';
        examples.appendChild(examplesTitle);
        
        section.examples.forEach(example => {
            const exampleCard = createExampleCard(example);
            examples.appendChild(exampleCard);
        });
        
        mainContent.appendChild(examples);
    }
    
    // Add exercises
    if (section.exercises && section.exercises.length > 0) {
        const exercises = document.createElement('div');
        exercises.className = 'exercises';
        
        const exercisesTitle = document.createElement('h3');
        exercisesTitle.textContent = 'Exercises';
        exercises.appendChild(exercisesTitle);
        
        section.exercises.forEach(exercise => {
            const exerciseCard = createExerciseCard(exercise);
            exercises.appendChild(exerciseCard);
        });
        
        mainContent.appendChild(exercises);
    }
    
    // Add interactive elements based on section content
    addInteractiveElements(section, mainContent);
    
    // Mark section as visited in user progress
    markSectionAsVisited(index);
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Create a concept card
function createConceptCard(concept) {
    const conceptCard = document.createElement('div');
    conceptCard.className = 'concept-card';
    
    const conceptName = document.createElement('h4');
    conceptName.className = 'concept-name';
    conceptName.textContent = concept.name;
    
    const conceptDescription = document.createElement('p');
    conceptDescription.className = 'concept-description';
    conceptDescription.textContent = concept.description;
    
    conceptCard.appendChild(conceptName);
    conceptCard.appendChild(conceptDescription);
    
    // Add properties if available
    if (concept.properties && concept.properties.length > 0) {
        const propertiesDiv = document.createElement('div');
        propertiesDiv.className = 'concept-properties';
        
        const propertiesTitle = document.createElement('h5');
        propertiesTitle.textContent = 'Properties:';
        propertiesDiv.appendChild(propertiesTitle);
        
        const propertiesList = document.createElement('ul');
        concept.properties.forEach(property => {
            const propertyItem = document.createElement('li');
            propertyItem.textContent = property;
            propertiesList.appendChild(propertyItem);
        });
        
        propertiesDiv.appendChild(propertiesList);
        conceptCard.appendChild(propertiesDiv);
    }
    
    // Add notation if available
    if (concept.notation) {
        const notationDiv = document.createElement('div');
        notationDiv.className = 'concept-notation';
        
        const notationTitle = document.createElement('h5');
        notationTitle.textContent = 'Notation:';
        notationDiv.appendChild(notationTitle);
        
        const notationText = document.createElement('p');
        notationText.textContent = concept.notation;
        notationDiv.appendChild(notationText);
        
        conceptCard.appendChild(notationDiv);
    }
    
    // Add examples if available
    if (concept.examples && concept.examples.length > 0) {
        const examplesDiv = document.createElement('div');
        examplesDiv.className = 'concept-examples';
        
        const examplesTitle = document.createElement('h5');
        examplesTitle.textContent = 'Examples:';
        examplesDiv.appendChild(examplesTitle);
        
        const examplesList = document.createElement('ul');
        concept.examples.forEach(example => {
            const exampleItem = document.createElement('li');
            exampleItem.textContent = example;
            examplesList.appendChild(exampleItem);
        });
        
        examplesDiv.appendChild(examplesList);
        conceptCard.appendChild(examplesDiv);
    }
    
    // Add balancing steps if available (specific to Balanced Chemical Equation concept)
    if (concept.balancingSteps) {
        const balancingSteps = document.createElement('div');
        balancingSteps.className = 'balancing-steps';
        
        const balancingTitle = document.createElement('h5');
        balancingTitle.textContent = 'Balancing Steps:';
        balancingSteps.appendChild(balancingTitle);
        
        const methodText = document.createElement('p');
        methodText.textContent = concept.balancingSteps.method;
        balancingSteps.appendChild(methodText);
        
        // Add individual steps
        if (concept.balancingSteps.steps && concept.balancingSteps.steps.length > 0) {
            concept.balancingSteps.steps.forEach(step => {
                const stepCard = createBalancingStepCard(step);
                balancingSteps.appendChild(stepCard);
            });
        }
        
        conceptCard.appendChild(balancingSteps);
    }
    
    return conceptCard;
}

// Create a balancing step card
function createBalancingStepCard(step) {
    const stepCard = document.createElement('div');
    stepCard.className = 'step-card';
    
    const stepHeader = document.createElement('div');
    stepHeader.className = 'step-header';
    
    const stepNumber = document.createElement('div');
    stepNumber.className = 'step-number';
    stepNumber.textContent = step.stepNumber;
    
    const stepTitle = document.createElement('h6');
    stepTitle.className = 'step-title';
    stepTitle.textContent = step.title;
    
    stepHeader.appendChild(stepNumber);
    stepHeader.appendChild(stepTitle);
    stepCard.appendChild(stepHeader);
    
    const stepDescription = document.createElement('p');
    stepDescription.className = 'step-description';
    stepDescription.textContent = step.description;
    stepCard.appendChild(stepDescription);
    
    // Add example if available
    if (step.example) {
        const stepExample = document.createElement('div');
        stepExample.className = 'step-example';
        
        // Handle different example formats
        if (typeof step.example === 'string') {
            stepExample.textContent = step.example;
        } else if (typeof step.example === 'object') {
            // For complex examples with equation and atom count
            if (step.example.equation) {
                const equationText = document.createElement('p');
                equationText.textContent = `Equation: ${step.example.equation}`;
                stepExample.appendChild(equationText);
            }
            
            if (step.example.atomCount) {
                const atomCountTitle = document.createElement('p');
                atomCountTitle.textContent = 'Atom Count:';
                stepExample.appendChild(atomCountTitle);
                
                const atomList = document.createElement('ul');
                for (const element in step.example.atomCount) {
                    const atomItem = document.createElement('li');
                    const counts = step.example.atomCount[element];
                    atomItem.textContent = `${element}: ${counts.reactants} atoms in reactants, ${counts.products} atoms in products`;
                    atomList.appendChild(atomItem);
                }
                stepExample.appendChild(atomList);
            }
            
            // For examples with element analysis
            if (step.example.element) {
                const elementText = document.createElement('p');
                elementText.textContent = `Element: ${step.example.element}`;
                stepExample.appendChild(elementText);
                
                if (step.example.analysis) {
                    const analysisText = document.createElement('p');
                    analysisText.textContent = `Analysis: ${step.example.analysis}`;
                    stepExample.appendChild(analysisText);
                }
                
                if (step.example.action) {
                    const actionText = document.createElement('p');
                    actionText.textContent = `Action: ${step.example.action}`;
                    stepExample.appendChild(actionText);
                }
                
                if (step.example.result) {
                    const resultText = document.createElement('p');
                    resultText.textContent = `Result: ${step.example.result}`;
                    stepExample.appendChild(resultText);
                }
            }
            
            // For final verification example
            if (step.example.verification) {
                const verificationTitle = document.createElement('p');
                verificationTitle.textContent = 'Verification:';
                stepExample.appendChild(verificationTitle);
                
                const verificationList = document.createElement('ul');
                for (const element in step.example.verification) {
                    const verItem = document.createElement('li');
                    const counts = step.example.verification[element];
                    verItem.textContent = `${element}: ${counts.LHS} atoms on LHS, ${counts.RHS} atoms on RHS - ${counts.balanced ? 'Balanced' : 'Not Balanced'}`;
                    verificationList.appendChild(verItem);
                }
                stepExample.appendChild(verificationList);
            }
        }
        
        stepCard.appendChild(stepExample);
    }
    
    // Add balancing action if available
    if (step.balancingAction) {
        const balancingAction = document.createElement('p');
        balancingAction.className = 'step-example';
        balancingAction.textContent = step.balancingAction;
        stepCard.appendChild(balancingAction);
    }
    
    // Add note if available
    if (step.note) {
        const stepNote = document.createElement('p');
        stepNote.className = 'step-note';
        stepNote.textContent = step.note;
        stepCard.appendChild(stepNote);
    }
    
    // Add notations if available
    if (step.notations) {
        const notationsDiv = document.createElement('div');
        notationsDiv.className = 'step-example';
        
        const notationsTitle = document.createElement('p');
        notationsTitle.textContent = 'Physical State Notations:';
        notationsDiv.appendChild(notationsTitle);
        
        const notationsList = document.createElement('ul');
        for (const notation in step.notations) {
            const notationItem = document.createElement('li');
            notationItem.textContent = `${notation}: ${step.notations[notation]}`;
            notationsList.appendChild(notationItem);
        }
        
        notationsDiv.appendChild(notationsList);
        stepCard.appendChild(notationsDiv);
    }
    
    // Add final check if available
    if (step.finalCheck) {
        const finalCheck = document.createElement('div');
        finalCheck.className = 'step-example';
        
        const finalCheckTitle = document.createElement('p');
        finalCheckTitle.textContent = 'Final Check:';
        finalCheck.appendChild(finalCheckTitle);
        
        const equationText = document.createElement('p');
        equationText.textContent = `Equation: ${step.finalCheck.equation}`;
        finalCheck.appendChild(equationText);
        
        stepCard.appendChild(finalCheck);
    }
    
    return stepCard;
}

// Create a visual card
function createVisualCard(visual) {
    const visualCard = document.createElement('div');
    visualCard.className = 'visual-card';
    
    const visualType = document.createElement('div');
    visualType.className = 'visual-type';
    visualType.textContent = visual.type;
    
    const visualDescription = document.createElement('p');
    visualDescription.className = 'visual-description';
    visualDescription.textContent = visual.description;
    
    visualCard.appendChild(visualType);
    visualCard.appendChild(visualDescription);
    
    if (visual.interactivityHint) {
        const visualHint = document.createElement('p');
        visualHint.className = 'visual-hint';
        visualHint.textContent = visual.interactivityHint;
        visualCard.appendChild(visualHint);
    }
    
    return visualCard;
}

// Create a theorem card
function createTheoremCard(theorem) {
    const theoremCard = document.createElement('div');
    theoremCard.className = 'theorem-card';
    
    const theoremStatement = document.createElement('p');
    theoremStatement.className = 'theorem-statement';
    theoremStatement.textContent = theorem.statement;
    
    const theoremExplanation = document.createElement('p');
    theoremExplanation.className = 'theorem-explanation';
    theoremExplanation.textContent = theorem.explanation;
    
    theoremCard.appendChild(theoremStatement);
    theoremCard.appendChild(theoremExplanation);
    
    if (theorem.proof) {
        const theoremProof = document.createElement('p');
        theoremProof.className = 'theorem-proof';
        theoremProof.textContent = `Proof: ${theorem.proof}`;
        theoremCard.appendChild(theoremProof);
    }
    
    return theoremCard;
}

// Create an example card
function createExampleCard(example) {
    const exampleCard = document.createElement('div');
    exampleCard.className = 'example-card';
    
    const exampleContent = document.createElement('p');
    exampleContent.className = 'example-content';
    exampleContent.textContent = example.content;
    
    const exampleContext = document.createElement('p');
    exampleContext.className = 'example-context';
    exampleContext.textContent = example.context;
    
    exampleCard.appendChild(exampleContent);
    exampleCard.appendChild(exampleContext);
    
    return exampleCard;
}

// Create an exercise card
function createExerciseCard(exercise) {
    const exerciseCard = document.createElement('div');
    exerciseCard.className = 'exercise-card';
    
    const exerciseType = document.createElement('div');
    exerciseType.className = 'exercise-type';
    exerciseType.textContent = exercise.type;
    
    const exerciseProblem = document.createElement('p');
    exerciseProblem.className = 'exercise-problem';
    exerciseProblem.textContent = exercise.problem;
    
    const exerciseDifficulty = document.createElement('p');
    exerciseDifficulty.className = 'exercise-difficulty';
    exerciseDifficulty.textContent = `Difficulty: ${exercise.difficulty}`;
    
    const exerciseSkill = document.createElement('p');
    exerciseSkill.className = 'exercise-skill';
    exerciseSkill.textContent = `Skill: ${exercise.skillTargeted}`;
    
    exerciseCard.appendChild(exerciseType);
    exerciseCard.appendChild(exerciseProblem);
    exerciseCard.appendChild(exerciseDifficulty);
    exerciseCard.appendChild(exerciseSkill);
    
    return exerciseCard;
}

// Add interactive elements based on section content
function addInteractiveElements(section, container) {
    // Add interactive equation balancing for section 1.1
    if (section.title === "1.1 Chemical Equations") {
        addInteractiveEquationBalancing(container);
    }
    
    // Add reaction type classifier for section 1.2
    if (section.title === "1.2 Types of Chemical Reactions") {
        addReactionTypeClassifier(container);
    }
    
    // Add oxidation effects simulator for section 1.3
    if (section.title === "1.3 Effects of Oxidation Reactions in Everyday Life") {
        addOxidationEffectsSimulator(container);
    }
}

// Add interactive equation balancing
function addInteractiveEquationBalancing(container) {
    const interactiveEquation = document.createElement('div');
    interactiveEquation.className = 'interactive-equation';
    
    const equationTitle = document.createElement('h3');
    equationTitle.className = 'interactive-equation-title';
    equationTitle.textContent = 'Interactive Equation Balancing';
    
    const equationDescription = document.createElement('p');
    equationDescription.textContent = 'Try to balance the following chemical equation by entering the correct coefficients:';
    
    const equationInput = document.createElement('div');
    equationInput.className = 'equation-input';
    
    // Create a sample equation to balance: Fe + H₂O → Fe₃O₄ + H₂
    const equationHTML = `
        <input type="number" min="1" max="20" class="coefficient-input" id="coef1" placeholder="?"> Fe + 
        <input type="number" min="1" max="20" class="coefficient-input" id="coef2" placeholder="?"> H₂O → 
        <input type="number" min="1" max="20" class="coefficient-input" id="coef3" placeholder="?"> Fe₃O₄ + 
        <input type="number" min="1" max="20" class="coefficient-input" id="coef4" placeholder="?"> H₂
    `;
    
    equationInput.innerHTML = equationHTML;
    
    const checkButton = document.createElement('button');
    checkButton.className = 'check-button';
    checkButton.textContent = 'Check Balance';
    
    const equationFeedback = document.createElement('div');
    equationFeedback.className = 'equation-feedback';
    
    checkButton.addEventListener('click', function() {
        const coef1 = parseInt(document.getElementById('coef1').value) || 0;
        const coef2 = parseInt(document.getElementById('coef2').value) || 0;
        const coef3 = parseInt(document.getElementById('coef3').value) || 0;
        const coef4 = parseInt(document.getElementById('coef4').value) || 0;
        
        // Check if the equation is balanced: 3Fe + 4H₂O → Fe₃O₄ + 4H₂
        const isBalanced = coef1 === 3 && coef2 === 4 && coef3 === 1 && coef4 === 4;
        
        if (isBalanced) {
            equationFeedback.className = 'equation-feedback correct';
            equationFeedback.innerHTML = '<strong>Correct!</strong> The equation is balanced. 3Fe + 4H₂O → Fe₃O₄ + 4H₂';
        } else {
            equationFeedback.className = 'equation-feedback incorrect';
            equationFeedback.innerHTML = '<strong>Not balanced yet.</strong> Try again. Check the number of atoms on each side.';
            
            // Provide hints
            let hints = [];
            
            // Check Fe balance
            const feLeft = coef1 * 1;
            const feRight = coef3 * 3;
            if (feLeft !== feRight) {
                hints.push(`Iron (Fe): ${feLeft} atoms on left, ${feRight} atoms on right`);
            }
            
            // Check H balance
            const hLeft = coef2 * 2;
            const hRight = coef4 * 2;
            if (hLeft !== hRight) {
                hints.push(`Hydrogen (H): ${hLeft} atoms on left, ${hRight} atoms on right`);
            }
            
            // Check O balance
            const oLeft = coef2 * 1;
            const oRight = coef3 * 4;
            if (oLeft !== oRight) {
                hints.push(`Oxygen (O): ${oLeft} atoms on left, ${oRight} atoms on right`);
            }
            
            if (hints.length > 0) {
                const hintsList = document.createElement('ul');
                hints.forEach(hint => {
                    const hintItem = document.createElement('li');
                    hintItem.textContent = hint;
                    hintsList.appendChild(hintItem);
                });
                equationFeedback.appendChild(hintsList);
            }
        }
    });
    
    interactiveEquation.appendChild(equationTitle);
    interactiveEquation.appendChild(equationDescription);
    interactiveEquation.appendChild(equationInput);
    interactiveEquation.appendChild(checkButton);
    interactiveEquation.appendChild(equationFeedback);
    
    container.appendChild(interactiveEquation);
}

// Add reaction type classifier
function addReactionTypeClassifier(container) {
    const reactionClassifier = document.createElement('div');
    reactionClassifier.className = 'interactive-equation';
    
    const classifierTitle = document.createElement('h3');
    classifierTitle.className = 'interactive-equation-title';
    classifierTitle.textContent = 'Reaction Type Classifier';
    
    const classifierDescription = document.createElement('p');
    classifierDescription.textContent = 'Identify the type of the following chemical reactions:';
    
    // Create a list of reactions to classify
    const reactions = [
        {
            equation: 'CaO + H₂O → Ca(OH)₂',
            type: 'combination',
            options: ['Combination', 'Decomposition', 'Displacement', 'Double Displacement', 'Redox']
        },
        {
            equation: 'CaCO₃ → CaO + CO₂',
            type: 'decomposition',
            options: ['Combination', 'Decomposition', 'Displacement', 'Double Displacement', 'Redox']
        },
        {
            equation: 'Zn + CuSO₄ → ZnSO₄ + Cu',
            type: 'displacement',
            options: ['Combination', 'Decomposition', 'Displacement', 'Double Displacement', 'Redox']
        }
    ];
    
    // Create reaction classification questions
    reactions.forEach((reaction, index) => {
        const reactionQuestion = document.createElement('div');
        reactionQuestion.className = 'reaction-question';
        reactionQuestion.style.marginBottom = '20px';
        
        const equationText = document.createElement('div');
        equationText.className = 'chemical-equation';
        equationText.textContent = reaction.equation;
        
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'options';
        
        reaction.options.forEach(option => {
            const optionLabel = document.createElement('label');
            optionLabel.className = 'option';
            
            const optionInput = document.createElement('input');
            optionInput.type = 'radio';
            optionInput.name = `reaction-${index}`;
            optionInput.value = option.toLowerCase();
            
            const optionText = document.createTextNode(option);
            
            optionLabel.appendChild(optionInput);
            optionLabel.appendChild(optionText);
            optionsContainer.appendChild(optionLabel);
        });
        
        const feedbackDiv = document.createElement('div');
        feedbackDiv.className = 'equation-feedback';
        feedbackDiv.id = `feedback-${index}`;
        
        const checkButton = document.createElement('button');
        checkButton.className = 'check-button';
        checkButton.textContent = 'Check Answer';
        checkButton.addEventListener('click', function() {
            const selectedOption = document.querySelector(`input[name="reaction-${index}"]:checked`);
            
            if (selectedOption) {
                if (selectedOption.value === reaction.type) {
                    feedbackDiv.className = 'equation-feedback correct';
                    feedbackDiv.textContent = 'Correct! This is a ' + reaction.type + ' reaction.';
                } else {
                    feedbackDiv.className = 'equation-feedback incorrect';
                    feedbackDiv.textContent = 'Incorrect. Try again.';
                }
            } else {
                feedbackDiv.className = 'equation-feedback incorrect';
                feedbackDiv.textContent = 'Please select an answer.';
            }
        });
        
        reactionQuestion.appendChild(equationText);
        reactionQuestion.appendChild(optionsContainer);
        reactionQuestion.appendChild(checkButton);
        reactionQuestion.appendChild(feedbackDiv);
        
        reactionClassifier.appendChild(reactionQuestion);
    });
    
    container.appendChild(reactionClassifier);
}

// Add oxidation effects simulator
function addOxidationEffectsSimulator(container) {
    const oxidationSimulator = document.createElement('div');
    oxidationSimulator.className = 'interactive-equation';
    
    const simulatorTitle = document.createElement('h3');
    simulatorTitle.className = 'interactive-equation-title';
    simulatorTitle.textContent = 'Oxidation Effects Simulator';
    
    const simulatorDescription = document.createElement('p');
    simulatorDescription.textContent = 'Explore how different conditions affect the rate of oxidation:';
    
    // Create simulation controls
    const simulationControls = document.createElement('div');
    simulationControls.className = 'simulation-controls';
    simulationControls.style.display = 'flex';
    simulationControls.style.flexWrap = 'wrap';
    simulationControls.style.gap = '15px';
    simulationControls.style.marginBottom = '20px';
    
    // Material selection
    const materialSelect = document.createElement('select');
    materialSelect.id = 'material-select';
    
    const materialOptions = [
        { value: 'iron', text: 'Iron' },
        { value: 'copper', text: 'Copper' },
        { value: 'silver', text: 'Silver' },
        { value: 'food', text: 'Food Oil' }
    ];
    
    materialOptions.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option.value;
        optionElement.textContent = option.text;
        materialSelect.appendChild(optionElement);
    });
    
    const materialLabel = document.createElement('label');
    materialLabel.textContent = 'Material: ';
    materialLabel.appendChild(materialSelect);
    
    // Environment selection
    const environmentSelect = document.createElement('select');
    environmentSelect.id = 'environment-select';
    
    const environmentOptions = [
        { value: 'air', text: 'Air (Normal)' },
        { value: 'humid', text: 'Humid Air' },
        { value: 'saltwater', text: 'Salt Water' },
        { value: 'nitrogen', text: 'Nitrogen (Inert)' }
    ];
    
    environmentOptions.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option.value;
        optionElement.textContent = option.text;
        environmentSelect.appendChild(optionElement);
    });
    
    const environmentLabel = document.createElement('label');
    environmentLabel.textContent = 'Environment: ';
    environmentLabel.appendChild(environmentSelect);
    
    // Temperature slider
    const temperatureContainer = document.createElement('div');
    
    const temperatureLabel = document.createElement('label');
    temperatureLabel.textContent = 'Temperature: ';
    temperatureLabel.htmlFor = 'temperature-slider';
    
    const temperatureSlider = document.createElement('input');
    temperatureSlider.type = 'range';
    temperatureSlider.id = 'temperature-slider';
    temperatureSlider.min = '0';
    temperatureSlider.max = '100';
    temperatureSlider.value = '25';
    
    const temperatureValue = document.createElement('span');
    temperatureValue.id = 'temperature-value';
    temperatureValue.textContent = '25°C';
    
    temperatureSlider.addEventListener('input', function() {
        temperatureValue.textContent = this.value + '°C';
    });
    
    temperatureContainer.appendChild(temperatureLabel);
    temperatureContainer.appendChild(temperatureSlider);
    temperatureContainer.appendChild(temperatureValue);
    
    // Simulation result
    const simulationResult = document.createElement('div');
    simulationResult.className = 'simulation-result';
    simulationResult.style.marginTop = '20px';
    simulationResult.style.padding = '20px';
    simulationResult.style.backgroundColor = '#f0f7ff';
    simulationResult.style.borderRadius = '8px';
    
    const resultTitle = document.createElement('h4');
    resultTitle.textContent = 'Simulation Result';
    
    const resultImage = document.createElement('div');
    resultImage.id = 'result-image';
    resultImage.style.height = '200px';
    resultImage.style.backgroundColor = '#ddd';
    resultImage.style.marginTop = '10px';
    resultImage.style.marginBottom = '10px';
    resultImage.style.borderRadius = '4px';
    resultImage.style.display = 'flex';
    resultImage.style.alignItems = 'center';
    resultImage.style.justifyContent = 'center';
    resultImage.textContent = 'Simulation image will appear here';
    
    const resultDescription = document.createElement('p');
    resultDescription.id = 'result-description';
    resultDescription.textContent = 'Select material, environment, and temperature, then run the simulation to see results.';
    
    simulationResult.appendChild(resultTitle);
    simulationResult.appendChild(resultImage);
    simulationResult.appendChild(resultDescription);
    
    // Run simulation button
    const runButton = document.createElement('button');
    runButton.className = 'check-button';
    runButton.textContent = 'Run Simulation';
    runButton.addEventListener('click', function() {
        const material = document.getElementById('material-select').value;
        const environment = document.getElementById('environment-select').value;
        const temperature = document.getElementById('temperature-slider').value;
        
        // Update result image (in a real app, this would show actual images)
        const resultImage = document.getElementById('result-image');
        resultImage.style.backgroundColor = getResultColor(material, environment, temperature);
        
        // Update result description
        const resultDescription = document.getElementById('result-description');
        resultDescription.textContent = getResultDescription(material, environment, temperature);
    });
    
    simulationControls.appendChild(materialLabel);
    simulationControls.appendChild(environmentLabel);
    simulationControls.appendChild(temperatureContainer);
    
    oxidationSimulator.appendChild(simulatorTitle);
    oxidationSimulator.appendChild(simulatorDescription);
    oxidationSimulator.appendChild(simulationControls);
    oxidationSimulator.appendChild(runButton);
    oxidationSimulator.appendChild(simulationResult);
    
    container.appendChild(oxidationSimulator);
}

// Helper function to get result color for oxidation simulation
function getResultColor(material, environment, temperature) {
    // Convert temperature to number
    const temp = parseInt(temperature);
    
    // Base colors for different materials
    const baseColors = {
        iron: '#a52a2a', // brown
        copper: '#2e8b57', // sea green
        silver: '#708090', // slate gray
        food: '#ffd700'  // gold
    };
    
    // Environment factors (darker = more oxidation)
    const envFactors = {
        air: 0.7,
        humid: 0.5,
        saltwater: 0.3,
        nitrogen: 0.9
    };
    
    // Temperature factor (higher temp = more oxidation)
    const tempFactor = 1 - (temp / 150); // 0-100 scale
    
    // Calculate lightness based on factors
    const lightness = Math.min(Math.max(envFactors[environment] * tempFactor * 100, 20), 80);
    
    // For iron, return a rust color with varying lightness
    if (material === 'iron') {
        return `hsl(0, 59%, ${lightness}%)`;
    }
    // For copper, return a green patina with varying lightness
    else if (material === 'copper') {
        return `hsl(160, 59%, ${lightness}%)`;
    }
    // For silver, return a tarnish color with varying lightness
    else if (material === 'silver') {
        return `hsl(0, 0%, ${lightness}%)`;
    }
    // For food oil, return a yellow-brown color with varying lightness
    else {
        return `hsl(43, 89%, ${lightness}%)`;
    }
}

// Helper function to get result description for oxidation simulation
function getResultDescription(material, environment, temperature) {
    // Convert temperature to number
    const temp = parseInt(temperature);
    
    // Base rate descriptions
    let rateDesc;
    if (temp < 20) {
        rateDesc = 'very slow';
    } else if (temp < 40) {
        rateDesc = 'slow';
    } else if (temp < 60) {
        rateDesc = 'moderate';
    } else if (temp < 80) {
        rateDesc = 'fast';
    } else {
        rateDesc = 'very fast';
    }
    
    // Environment effect
    let envEffect;
    switch (environment) {
        case 'air':
            envEffect = 'normal oxidation';
            break;
        case 'humid':
            envEffect = 'accelerated oxidation due to moisture';
            break;
        case 'saltwater':
            envEffect = 'rapid oxidation due to electrolytes in salt water';
            break;
        case 'nitrogen':
            envEffect = 'minimal oxidation due to absence of oxygen';
            break;
    }
    
    // Material-specific descriptions
    switch (material) {
        case 'iron':
            return `Iron shows ${rateDesc} rusting with ${envEffect}. The reddish-brown iron oxide (Fe₂O₃) forms as iron reacts with oxygen and water. ${environment === 'saltwater' ? 'Salt accelerates the process by increasing conductivity.' : ''} ${temp > 60 ? 'High temperature accelerates the reaction rate.' : ''}`;
            
        case 'copper':
            return `Copper develops a ${rateDesc} patina with ${envEffect}. The green coating is copper carbonate (CuCO₃) formed when copper reacts with carbon dioxide, oxygen, and water. ${environment === 'saltwater' ? 'Salt water creates copper chloride compounds in addition to the patina.' : ''} ${temp > 60 ? 'High temperature accelerates the reaction rate.' : ''}`;
            
        case 'silver':
            return `Silver shows ${rateDesc} tarnishing with ${envEffect}. The black coating is silver sulfide (Ag₂S) formed when silver reacts with sulfur compounds in the air. ${environment === 'saltwater' ? 'Salt water significantly accelerates tarnishing.' : ''} ${temp > 60 ? 'High temperature accelerates the reaction rate.' : ''}`;
            
        case 'food':
            return `Food oil becomes rancid at a ${rateDesc} rate with ${envEffect}. Rancidity occurs when fats and oils are oxidized, causing unpleasant smell and taste. ${environment === 'nitrogen' ? 'Nitrogen atmosphere prevents rancidity by excluding oxygen.' : ''} ${temp > 60 ? 'High temperature significantly accelerates rancidity.' : ''}`;
    }
}

// Update section navigation buttons
function updateSectionNavButtons(activeIndex) {
    const sectionButtons = document.querySelectorAll('.section-button');
    
    sectionButtons.forEach((button, index) => {
        if (index === activeIndex) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

// Update navigation buttons (prev/next)
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentSectionIndex === 0;
    nextBtn.disabled = currentSectionIndex === totalSections - 1;
}

// Set up accessibility controls
function setupAccessibilityControls() {
    const increaseFontBtn = document.getElementById('increaseFontSize');
    const decreaseFontBtn = document.getElementById('decreaseFontSize');
    const contrastBtn = document.getElementById('toggleContrast');
    const printBtn = document.getElementById('printPage');
    
    increaseFontBtn.addEventListener('click', function() {
        document.body.classList.toggle('large-text');
    });
    
    decreaseFontBtn.addEventListener('click', function() {
        document.body.classList.remove('large-text');
    });
    
    contrastBtn.addEventListener('click', function() {
        document.body.classList.toggle('high-contrast');
    });
    
    printBtn.addEventListener('click', function() {
        window.print();
    });
}

// Initialize progress tracker
function initializeProgressTracker() {
    updateProgressTracker();
}

// Update progress tracker
function updateProgressTracker() {
    const progressFill = document.getElementById('progressFill');
    const visitedSections = Object.keys(userProgress).length;
    const progressPercentage = (visitedSections / totalSections) * 100;
    
    progressFill.style.width = `${progressPercentage}%`;
}

// Mark section as visited
function markSectionAsVisited(index) {
    userProgress[index] = true;
    updateProgressTracker();
}

// Set up footer links
function setupFooterLinks() {
    const footerLinks = document.querySelectorAll('.footer-link');
    
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const linkText = this.textContent.toLowerCase();
            
            if (linkText === 'glossary') {
                showGlossary();
            } else if (linkText === 'periodic table') {
                showPeriodicTable();
            } else if (linkText === 'practice quiz') {
                showPracticeQuiz();
            } else if (linkText === 'resources') {
                showResources();
            }
        });
    });
}

// Show glossary
function showGlossary() {
    const mainContent = document.getElementById('mainContent');
    
    // Clear previous content
    mainContent.innerHTML = '';
    
    // Create glossary section
    const glossary = document.createElement('div');
    glossary.className = 'glossary';
    
    const glossaryTitle = document.createElement('h2');
    glossaryTitle.className = 'glossary-title';
    glossaryTitle.textContent = 'Chemistry Glossary';
    
    const glossaryList = document.createElement('div');
    glossaryList.className = 'glossary-list';
    
    // Add vocabulary terms from teaching resources
    const vocabulary = chemistryData.teachingResources.keyVocabulary;
    
    vocabulary.forEach(term => {
        const glossaryItem = document.createElement('div');
        glossaryItem.className = 'glossary-item';
        
        const glossaryTerm = document.createElement('div');
        glossaryTerm.className = 'glossary-term';
        glossaryTerm.textContent = term.term;
        
        const glossaryDefinition = document.createElement('p');
        glossaryDefinition.className = 'glossary-definition';
        glossaryDefinition.textContent = term.definition;
        
        const glossarySymbol = document.createElement('p');
        glossarySymbol.className = 'glossary-symbol';
        glossarySymbol.textContent = `Symbol: ${term.symbol}`;
        
        glossaryItem.appendChild(glossaryTerm);
        glossaryItem.appendChild(glossaryDefinition);
        glossaryItem.appendChild(glossarySymbol);
        
        glossaryList.appendChild(glossaryItem);
    });
    
    glossary.appendChild(glossaryTitle);
    glossary.appendChild(glossaryList);
    
    mainContent.appendChild(glossary);
    
    // Update section navigation
    updateSectionNavButtons(-1); // No section active
}

// Show periodic table
function showPeriodicTable() {
    const mainContent = document.getElementById('mainContent');
    
    // Clear previous content
    mainContent.innerHTML = '';
    
    // Create periodic table section
    const periodicTableSection = document.createElement('div');
    periodicTableSection.className = 'periodic-table-section';
    
    const periodicTableTitle = document.createElement('h2');
    periodicTableTitle.className = 'section-title';
    periodicTableTitle.textContent = 'Periodic Table of Elements';
    
    const periodicTableDescription = document.createElement('p');
    periodicTableDescription.className = 'section-summary';
    periodicTableDescription.textContent = 'Click on any element to see more details about its properties and chemical behavior.';
    
    // Create a simplified periodic table (just a few elements for demonstration)
    const periodicTable = document.createElement('div');
    periodicTable.className = 'periodic-table';
    
    // Define some common elements relevant to chemical reactions
    const elements = [
        { symbol: 'H', name: 'Hydrogen', number: 1, category: 'nonmetal' },
        { symbol: 'He', name: 'Helium', number: 2, category: 'noble-gas' },
        { symbol: 'Li', name: 'Lithium', number: 3, category: 'alkali-metal' },
        { symbol: 'Be', name: 'Beryllium', number: 4, category: 'alkaline-earth' },
        { symbol: 'B', name: 'Boron', number: 5, category: 'metalloid' },
        { symbol: 'C', name: 'Carbon', number: 6, category: 'nonmetal' },
        { symbol: 'N', name: 'Nitrogen', number: 7, category: 'nonmetal' },
        { symbol: 'O', name: 'Oxygen', number: 8, category: 'nonmetal' },
        { symbol: 'F', name: 'Fluorine', number: 9, category: 'nonmetal' },
        { symbol: 'Ne', name: 'Neon', number: 10, category: 'noble-gas' },
        { symbol: 'Na', name: 'Sodium', number: 11, category: 'alkali-metal' },
        { symbol: 'Mg', name: 'Magnesium', number: 12, category: 'alkaline-earth' },
        { symbol: 'Al', name: 'Aluminum', number: 13, category: 'metal' },
        { symbol: 'Si', name: 'Silicon', number: 14, category: 'metalloid' },
        { symbol: 'P', name: 'Phosphorus', number: 15, category: 'nonmetal' },
        { symbol: 'S', name: 'Sulfur', number: 16, category: 'nonmetal' },
        { symbol: 'Cl', name: 'Chlorine', number: 17, category: 'nonmetal' },
        { symbol: 'Ar', name: 'Argon', number: 18, category: 'noble-gas' },
        { symbol: 'K', name: 'Potassium', number: 19, category: 'alkali-metal' },
        { symbol: 'Ca', name: 'Calcium', number: 20, category: 'alkaline-earth' },
        { symbol: 'Fe', name: 'Iron', number: 26, category: 'transition-metal' },
        { symbol: 'Cu', name: 'Copper', number: 29, category: 'transition-metal' },
        { symbol: 'Zn', name: 'Zinc', number: 30, category: 'transition-metal' },
        { symbol: 'Ag', name: 'Silver', number: 47, category: 'transition-metal' },
        { symbol: 'Au', name: 'Gold', number: 79, category: 'transition-metal' }
    ];
    
    // Create element boxes
    elements.forEach(element => {
        const elementBox = document.createElement('div');
        elementBox.className = `element-box ${element.category}`;
        elementBox.dataset.element = element.symbol;
        
        const elementNumber = document.createElement('div');
        elementNumber.className = 'element-number';
        elementNumber.textContent = element.number;
        
        const elementSymbol = document.createElement('div');
        elementSymbol.className = 'element-symbol';
        elementSymbol.textContent = element.symbol;
        
        const elementName = document.createElement('div');
        elementName.className = 'element-name';
        elementName.textContent = element.name;
        elementName.style.fontSize = '0.7rem';
        
        elementBox.appendChild(elementNumber);
        elementBox.appendChild(elementSymbol);
        elementBox.appendChild(elementName);
        
        elementBox.addEventListener('click', function() {
            showElementDetails(element);
        });
        
        periodicTable.appendChild(elementBox);
    });
    
    // Add legend
    const legend = document.createElement('div');
    legend.style.marginTop = '20px';
    legend.style.display = 'flex';
    legend.style.flexWrap = 'wrap';
    legend.style.gap = '10px';
    
    const categories = [
        { name: 'Metals', class: 'metal' },
        { name: 'Nonmetals', class: 'nonmetal' },
        { name: 'Metalloids', class: 'metalloid' },
        { name: 'Noble Gases', class: 'noble-gas' },
        { name: 'Alkali Metals', class: 'alkali-metal' },
        { name: 'Alkaline Earth Metals', class: 'alkaline-earth' },
        { name: 'Transition Metals', class: 'transition-metal' }
    ];
    
    categories.forEach(category => {
        const legendItem = document.createElement('div');
        legendItem.style.display = 'flex';
        legendItem.style.alignItems = 'center';
        legendItem.style.marginRight = '15px';
        
        const colorBox = document.createElement('div');
        colorBox.className = category.class;
        colorBox.style.width = '20px';
        colorBox.style.height = '20px';
        colorBox.style.marginRight = '5px';
        
        const categoryName = document.createElement('span');
        categoryName.textContent = category.name;
        
        legendItem.appendChild(colorBox);
        legendItem.appendChild(categoryName);
        
        legend.appendChild(legendItem);
    });
    
    periodicTableSection.appendChild(periodicTableTitle);
    periodicTableSection.appendChild(periodicTableDescription);
    periodicTableSection.appendChild(periodicTable);
    periodicTableSection.appendChild(legend);
    
    mainContent.appendChild(periodicTableSection);
    
    // Update section navigation
    updateSectionNavButtons(-1); // No section active
}

// Show element details
function showElementDetails(element) {
    const modal = document.getElementById('elementModal');
    const modalTitle = document.getElementById('elementModalTitle');
    const elementProperties = document.getElementById('elementProperties');
    
    modalTitle.textContent = `${element.name} (${element.symbol})`;
    
    // Clear previous content
    elementProperties.innerHTML = '';
    
    // Add element properties
    const properties = [
        { name: 'Atomic Number', value: element.number },
        { name: 'Category', value: element.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) },
        { name: 'Common in Reactions', value: getCommonReactions(element.symbol) }
    ];
    
    properties.forEach(prop => {
        const property = document.createElement('div');
        property.className = 'property';
        
        const propertyName = document.createElement('div');
        propertyName.className = 'property-name';
        propertyName.textContent = prop.name;
        
        const propertyValue = document.createElement('div');
        propertyValue.className = 'property-value';
        propertyValue.textContent = prop.value;
        
        property.appendChild(propertyName);
        property.appendChild(propertyValue);
        
        elementProperties.appendChild(property);
    });
    
    // Show modal
    modal.style.display = 'flex';
    
    // Close modal when clicking the close button
    document.getElementById('closeModal').addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close modal when clicking outside the content
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Get common reactions for an element
function getCommonReactions(symbol) {
    switch (symbol) {
        case 'H':
            return 'Forms water with oxygen (2H₂ + O₂ → 2H₂O)';
        case 'O':
            return 'Oxidation reactions, combustion, respiration';
        case 'Na':
            return 'Reacts vigorously with water (2Na + 2H₂O → 2NaOH + H₂)';
        case 'Cl':
            return 'Forms salts with metals (2Na + Cl₂ → 2NaCl)';
        case 'Fe':
            return 'Rusting (4Fe + 3O₂ + 6H₂O → 4Fe(OH)₃)';
        case 'Cu':
            return 'Displacement reactions (Fe + CuSO₄ → FeSO₄ + Cu)';
        case 'Mg':
            return 'Burns with bright white flame (2Mg + O₂ → 2MgO)';
        case 'Ca':
            return 'Reacts with water (Ca + 2H₂O → Ca(OH)₂ + H₂)';
        default:
            return 'Various chemical reactions';
    }
}

// Show practice quiz
function showPracticeQuiz() {
    const mainContent = document.getElementById('mainContent');
    
    // Clear previous content
    mainContent.innerHTML = '';
    
    // Create quiz section
    const quizSection = document.createElement('div');
    quizSection.className = 'quiz-section';
    
    const quizTitle = document.createElement('h2');
    quizTitle.className = 'quiz-title';
    quizTitle.textContent = 'Practice Quiz: Chemical Reactions and Equations';
    
    // Create quiz questions
    const questions = [
        {
            question: 'Which of the following is a balanced chemical equation?',
            options: [
                'H₂ + O₂ → H₂O',
                '2H₂ + O₂ → 2H₂O',
                'H₂ + O → H₂O',
                'H + O → H₂O'
            ],
            correctAnswer: 1
        },
        {
            question: 'The reaction CaO + H₂O → Ca(OH)₂ is an example of:',
            options: [
                'Decomposition reaction',
                'Displacement reaction',
                'Combination reaction',
                'Double displacement reaction'
            ],
            correctAnswer: 2
        },
        {
            question: 'In the reaction 2Cu + O₂ → 2CuO, copper is:',
            options: [
                'Oxidized',
                'Reduced',
                'Neither oxidized nor reduced',
                'Both oxidized and reduced'
            ],
            correctAnswer: 0
        },
        {
            question: 'Which of the following is NOT a sign of a chemical reaction?',
            options: [
                'Change in color',
                'Evolution of gas',
                'Change in shape',
                'Formation of precipitate'
            ],
            correctAnswer: 2
        },
        {
            question: 'Rancidity in food is caused by:',
            options: [
                'Reduction of fats',
                'Oxidation of fats',
                'Hydrolysis of proteins',
                'Fermentation of carbohydrates'
            ],
            correctAnswer: 1
        }
    ];
    
    // Create quiz form
    const quizForm = document.createElement('form');
    quizForm.id = 'quiz-form';
    
    questions.forEach((q, qIndex) => {
        const quizQuestion = document.createElement('div');
        quizQuestion.className = 'quiz-question';
        
        const questionText = document.createElement('p');
        questionText.className = 'question-text';
        questionText.textContent = `${qIndex + 1}. ${q.question}`;
        
        const options = document.createElement('div');
        options.className = 'options';
        
        q.options.forEach((option, oIndex) => {
            const optionLabel = document.createElement('label');
            optionLabel.className = 'option';
            
            const optionInput = document.createElement('input');
            optionInput.type = 'radio';
            optionInput.name = `question-${qIndex}`;
            optionInput.value = oIndex;
            
            const optionText = document.createTextNode(option);
            
            optionLabel.appendChild(optionInput);
            optionLabel.appendChild(optionText);
            options.appendChild(optionLabel);
        });
        
        quizQuestion.appendChild(questionText);
        quizQuestion.appendChild(options);
        quizForm.appendChild(quizQuestion);
    });
    
    // Submit button
    const submitButton = document.createElement('button');
    submitButton.className = 'submit-quiz';
    submitButton.type = 'button';
    submitButton.textContent = 'Submit Quiz';
    
    // Quiz results
    const quizResults = document.createElement('div');
    quizResults.id = 'quiz-results';
    quizResults.style.display = 'none';
    
    submitButton.addEventListener('click', function() {
        // Calculate score
        let score = 0;
        questions.forEach((q, qIndex) => {
            const selectedOption = document.querySelector(`input[name="question-${qIndex}"]:checked`);
            if (selectedOption && parseInt(selectedOption.value) === q.correctAnswer) {
                score++;
            }
        });
        
        // Display results
        quizResults.style.display = 'block';
        quizResults.className = 'quiz-results';
        quizResults.innerHTML = `
            <div class="score">Your Score: ${score}/${questions.length}</div>
            <p>Great job! Keep studying to master chemical reactions and equations.</p>
        `;
        
        // Scroll to results
        quizResults.scrollIntoView({ behavior: 'smooth' });
    });
    
    quizForm.appendChild(submitButton);
    quizForm.appendChild(quizResults);
    
    quizSection.appendChild(quizTitle);
    quizSection.appendChild(quizForm);
    
    mainContent.appendChild(quizSection);
    
    // Update section navigation
    updateSectionNavButtons(-1); // No section active
}

// Show resources
function showResources() {
    const mainContent = document.getElementById('mainContent');
    
    // Clear previous content
    mainContent.innerHTML = '';
    
    // Create resources section
    const resourcesSection = document.createElement('div');
    resourcesSection.className = 'resources-section';
    
    const resourcesTitle = document.createElement('h2');
    resourcesTitle.className = 'section-title';
    resourcesTitle.textContent = 'Teaching and Learning Resources';
    
    // Create tabs
    const tabContainer = document.createElement('div');
    tabContainer.className = 'tab-container';
    
    const tabs = document.createElement('div');
    tabs.className = 'tabs';
    
    const tabContents = document.createElement('div');
    tabContents.className = 'tab-contents';
    
    // Define tabs
    const tabData = [
        {
            id: 'misconceptions',
            title: 'Common Misconceptions',
            content: createMisconceptionsContent()
        },
        {
            id: 'assessment',
            title: 'Assessment Ideas',
            content: createAssessmentContent()
        },
        {
            id: 'differentiation',
            title: 'Differentiation Tips',
            content: createDifferentiationContent()
        },
        {
            id: 'applications',
            title: 'Practical Applications',
            content: createApplicationsContent()
        },
        {
            id: 'heritage',
            title: 'Scientific Heritage',
            content: createHeritageContent()
        }
    ];
    
    // Create tab buttons and content
    tabData.forEach((tab, index) => {
        const tabButton = document.createElement('div');
        tabButton.className = 'tab';
        tabButton.textContent = tab.title;
        tabButton.dataset.tabId = tab.id;
        
        if (index === 0) {
            tabButton.classList.add('active');
        }
        
        tabButton.addEventListener('click', function() {
            // Remove active class from all tabs
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            document.getElementById(`${this.dataset.tabId}-content`).classList.add('active');
        });
        
        tabs.appendChild(tabButton);
        
        const tabContent = document.createElement('div');
        tabContent.className = 'tab-content';
        tabContent.id = `${tab.id}-content`;
        
        if (index === 0) {
            tabContent.classList.add('active');
        }
        
        tabContent.appendChild(tab.content);
        tabContents.appendChild(tabContent);
    });
    
    tabContainer.appendChild(tabs);
    tabContainer.appendChild(tabContents);
    
    resourcesSection.appendChild(resourcesTitle);
    resourcesSection.appendChild(tabContainer);
    
    mainContent.appendChild(resourcesSection);
    
    // Update section navigation
    updateSectionNavButtons(-1); // No section active
}

// Create misconceptions content
function createMisconceptionsContent() {
    const content = document.createElement('div');
    
    const misconceptions = chemistryData.teachingResources.commonMisconceptions;
    
    misconceptions.forEach(misconception => {
        const misconceptionCard = document.createElement('div');
        misconceptionCard.className = 'misconception-card';
        
        const misconceptionTitle = document.createElement('div');
        misconceptionTitle.className = 'misconception-title';
        misconceptionTitle.textContent = misconception.misconception;
        
        const misconceptionCorrection = document.createElement('p');
        misconceptionCorrection.className = 'misconception-correction';
        misconceptionCorrection.textContent = misconception.correction;
        
        misconceptionCard.appendChild(misconceptionTitle);
        misconceptionCard.appendChild(misconceptionCorrection);
        
        content.appendChild(misconceptionCard);
    });
    
    return content;
}

// Create assessment content
function createAssessmentContent() {
    const content = document.createElement('div');
    
    const assessments = chemistryData.teachingResources.assessmentIdeas;
    
    assessments.forEach(assessment => {
        const assessmentCard = document.createElement('div');
        assessmentCard.className = 'assessment-card';
        
        const assessmentType = document.createElement('div');
        assessmentType.className = 'assessment-type';
        assessmentType.textContent = assessment.questionType;
        
        const assessmentQuestion = document.createElement('p');
        assessmentQuestion.className = 'assessment-question';
        assessmentQuestion.textContent = assessment.question;
        
        const assessmentAnswer = document.createElement('p');
        assessmentAnswer.className = 'assessment-answer';
        assessmentAnswer.textContent = `Answer: ${assessment.answer}`;
        
        assessmentCard.appendChild(assessmentType);
        assessmentCard.appendChild(assessmentQuestion);
        assessmentCard.appendChild(assessmentAnswer);
        
        content.appendChild(assessmentCard);
    });
    
    return content;
}

// Create differentiation content
function createDifferentiationContent() {
    const content = document.createElement('div');
    
    const differentiation = chemistryData.teachingResources.differentiationTips;
    
    // Support strategies
    const supportSection = document.createElement('div');
    supportSection.className = 'differentiation-section';
    
    const supportTitle = document.createElement('h3');
    supportTitle.textContent = 'Support Strategies';
    supportSection.appendChild(supportTitle);
    
    const supportList = document.createElement('ul');
    differentiation.support.forEach(tip => {
        const tipItem = document.createElement('li');
        tipItem.textContent = tip;
        supportList.appendChild(tipItem);
    });
    
    supportSection.appendChild(supportList);
    content.appendChild(supportSection);
    
    // Extension strategies
    const extensionSection = document.createElement('div');
    extensionSection.className = 'differentiation-section';
    
    const extensionTitle = document.createElement('h3');
    extensionTitle.textContent = 'Extension Strategies';
    extensionSection.appendChild(extensionTitle);
    
    const extensionList = document.createElement('ul');
    differentiation.extension.forEach(tip => {
        const tipItem = document.createElement('li');
        tipItem.textContent = tip;
        extensionList.appendChild(tipItem);
    });
    
    extensionSection.appendChild(extensionList);
    content.appendChild(extensionSection);
    
    return content;
}

// Create applications content
function createApplicationsContent() {
    const content = document.createElement('div');
    
    const applications = chemistryData.practicalApplications;
    
    applications.forEach(application => {
        const applicationCard = document.createElement('div');
        applicationCard.className = 'application-card';
        
        const applicationContext = document.createElement('div');
        applicationContext.className = 'application-context';
        applicationContext.textContent = application.context;
        
        const applicationDescription = document.createElement('p');
        applicationDescription.textContent = application.description;
        
        applicationCard.appendChild(applicationContext);
        applicationCard.appendChild(applicationDescription);
        
        content.appendChild(applicationCard);
    });
    
    return content;
}

// Create heritage content
function createHeritageContent() {
    const content = document.createElement('div');
    
    const heritage = chemistryData.scientificHeritage;
    
    // Historical context
    const historicalSection = document.createElement('div');
    historicalSection.className = 'heritage-section';
    
    const historicalTitle = document.createElement('div');
    historicalTitle.className = 'heritage-title';
    historicalTitle.textContent = 'Historical Context';
    
    const historicalContent = document.createElement('p');
    historicalContent.className = 'heritage-content';
    historicalContent.textContent = heritage.historicalContext;
    
    historicalSection.appendChild(historicalTitle);
    historicalSection.appendChild(historicalContent);
    content.appendChild(historicalSection);
    
    // Indian contributions
    const indianSection = document.createElement('div');
    indianSection.className = 'heritage-section';
    
    const indianTitle = document.createElement('div');
    indianTitle.className = 'heritage-title';
    indianTitle.textContent = 'Indian Contributions';
    
    const indianList = document.createElement('ul');
    indianList.className = 'heritage-list';
    
    heritage.indianContributions.forEach(contribution => {
        const contributionItem = document.createElement('li');
        contributionItem.textContent = contribution;
        indianList.appendChild(contributionItem);
    });
    
    indianSection.appendChild(indianTitle);
    indianSection.appendChild(indianList);
    content.appendChild(indianSection);
    
    // Cultural significance
    const culturalSection = document.createElement('div');
    culturalSection.className = 'heritage-section';
    
    const culturalTitle = document.createElement('div');
    culturalTitle.className = 'heritage-title';
    culturalTitle.textContent = 'Cultural Significance';
    
    const culturalContent = document.createElement('p');
    culturalContent.className = 'heritage-content';
    culturalContent.textContent = heritage.culturalSignificance;
    
    culturalSection.appendChild(culturalTitle);
    culturalSection.appendChild(culturalContent);
    content.appendChild(culturalSection);
    
    return content;
}