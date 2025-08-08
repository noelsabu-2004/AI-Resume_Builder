// Global variables
let currentStep = 1;
let totalSteps = 7;
let resumeData = {};
let currentEnhancementTarget = null;

// Sample data from the provided JSON
const sampleData = {
    personal: {
        fullName: "Sarah Johnson",
        email: "sarah.johnson@email.com",
        phone: "+1 (555) 123-4567",
        address: "San Francisco, CA",
        linkedin: "https://linkedin.com/in/sarahjohnson",
        portfolio: "https://sarahjohnson.dev"
    },
    summary: "Experienced Full Stack Developer with 5+ years of expertise in modern web technologies. Proven track record of delivering scalable applications and leading development teams. Passionate about creating user-centric solutions that drive business growth.",
    skills: {
        technical: "JavaScript, React, Node.js, Python, Django, PostgreSQL, AWS, Docker, Git",
        soft: "Leadership, Problem Solving, Communication, Team Collaboration, Project Management"
    },
    education: [
        {
            degree: "Bachelor of Science in Computer Science",
            institution: "Stanford University",
            year: "2018-2022",
            gpa: "3.8/4.0"
        }
    ],
    experience: [
        {
            company: "TechCorp Solutions",
            position: "Senior Full Stack Developer",
            duration: "Jan 2023 - Present",
            description: "Lead development of customer-facing web applications serving 10,000+ users. Implemented CI/CD pipelines reducing deployment time by 60%. Mentored junior developers and conducted code reviews."
        },
        {
            company: "StartupXYZ",
            position: "Frontend Developer",
            duration: "Jun 2022 - Dec 2022",
            description: "Built responsive React applications with 98% performance scores. Collaborated with UX team to implement pixel-perfect designs. Reduced page load times by 40% through optimization techniques."
        }
    ],
    projects: [
        {
            name: "E-commerce Platform",
            technologies: "React, Node.js, MongoDB, Stripe",
            duration: "6 months",
            description: "Full-stack e-commerce solution with payment processing, inventory management, and admin dashboard. Handled 1000+ concurrent users during peak traffic."
        }
    ],
    additional: {
        certifications: "AWS Certified Developer Associate, Google Cloud Professional",
        languages: "English (Native), Spanish (Conversational)",
        achievements: "Employee of the Month (3x), Published tech articles with 5K+ views"
    }
};

// AI Enhancement examples
const aiEnhancements = {
    summary: {
        original: "I am a developer with experience in web technologies.",
        enhanced: "Results-driven Full Stack Developer with 5+ years of experience building scalable web applications. Expertise in modern JavaScript frameworks and cloud technologies, with a proven track record of delivering high-performance solutions that enhance user experience and drive business growth."
    },
    experience: {
        original: "Worked on web applications and helped other developers.",
        enhanced: "• Led development of customer-facing web applications serving 10,000+ daily active users\n• Implemented automated CI/CD pipelines, reducing deployment time by 60% and improving release reliability\n• Mentored 5 junior developers, conducting code reviews and establishing best practices\n• Collaborated cross-functionally with product and design teams to deliver feature requirements on schedule"
    },
    skills: {
        original: "JavaScript, React, Python",
        enhanced: "Technical Skills: JavaScript (ES6+), React.js, Node.js, Python, Django, PostgreSQL, AWS (EC2, S3, Lambda), Docker, Git, REST APIs\n\nCore Competencies: Full Stack Development, System Architecture, Database Design, Performance Optimization, Agile/Scrum, Code Review, Technical Leadership"
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Load sample data into forms for demo purposes
    loadSampleData();
    
    // Initialize step navigation
    updateStepProgress();
    updateNavigationButtons();
    
    // Add form validation listeners
    addFormValidationListeners();
    
    // Initialize tooltips and other Bootstrap components
    initializeBootstrapComponents();
});

// Page Navigation Functions
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');
    
    // Show the selected page
    document.getElementById(pageId).style.display = 'block';
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function startAiGeneration() {
    const jobDescription = document.getElementById('jobDescription').value;
    const name = document.getElementById('aiName').value;
    const email = document.getElementById('aiEmail').value;
    const experience = document.getElementById('aiExperience').value;
    
    if (!name || !email) {
        showToast('Please fill in your name and email', 'warning');
        return;
    }
    
    // Close modal and show loading
    const modal = bootstrap.Modal.getInstance(document.getElementById('aiModal'));
    modal.hide();
    
    // Simulate AI processing
    showToast('Generating your resume with AI...', 'info');
    
    setTimeout(() => {
        // Pre-fill some basic information
        document.querySelector('input[name="fullName"]').value = name;
        document.querySelector('input[name="email"]').value = email;
        
        showPage('form-page');
        showToast('AI analysis complete! Please review and complete your information.', 'success');
    }, 2000);
}

function showComingSoon(feature) {
    showToast(`${feature} feature coming soon! For now, please use the manual form.`, 'info');
}

// Step Navigation Functions
function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < totalSteps) {
            // Save current step data
            saveStepData(currentStep);
            
            // Move to next step
            currentStep++;
            showStep(currentStep);
            updateStepProgress();
            updateNavigationButtons();
            
            // Smooth scroll to top
            document.querySelector('.main-content').scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }
}

function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
        updateStepProgress();
        updateNavigationButtons();
        
        // Smooth scroll to top
        document.querySelector('.main-content').scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

function showStep(stepNumber) {
    // Hide all steps
    const steps = document.querySelectorAll('.form-step');
    steps.forEach(step => step.classList.remove('active'));
    
    // Show current step
    document.getElementById(`step-${stepNumber}`).classList.add('active');
    
    // Update sidebar
    updateSidebarSteps();
}

function updateStepProgress() {
    const progressPercentage = Math.round((currentStep / totalSteps) * 100);
    document.querySelector('.progress-percentage').textContent = `${progressPercentage}%`;
    document.querySelector('.progress-bar').style.width = `${progressPercentage}%`;
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    // Show/hide previous button
    prevBtn.style.display = currentStep > 1 ? 'block' : 'none';
    
    // Show/hide next vs submit button
    if (currentStep === totalSteps) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
}

function updateSidebarSteps() {
    const stepItems = document.querySelectorAll('.step-item');
    
    stepItems.forEach((item, index) => {
        const stepNum = index + 1;
        const stepStatus = item.querySelector('.step-status');
        
        // Remove all classes
        item.classList.remove('active', 'completed');
        
        if (stepNum < currentStep) {
            item.classList.add('completed');
            stepStatus.textContent = 'Completed';
        } else if (stepNum === currentStep) {
            item.classList.add('active');
            stepStatus.textContent = 'In Progress';
        } else {
            stepStatus.textContent = 'Pending';
        }
    });
}

// Form Validation Functions
function validateCurrentStep() {
    const currentForm = document.querySelector(`#step-${currentStep} form`);
    if (!currentForm) return true;
    
    const requiredFields = currentForm.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('is-invalid');
            isValid = false;
        } else {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
        }
    });
    
    if (!isValid) {
        showToast('Please fill in all required fields', 'warning');
    }
    
    return isValid;
}

function addFormValidationListeners() {
    // Add real-time validation
    const allInputs = document.querySelectorAll('input, textarea, select');
    allInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.hasAttribute('required')) {
                if (this.value.trim()) {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                } else {
                    this.classList.remove('is-valid');
                    this.classList.add('is-invalid');
                }
            }
        });
    });
}

// Data Management Functions
function saveStepData(stepNumber) {
    const form = document.querySelector(`#step-${stepNumber} form`);
    if (!form) return;
    
    const formData = new FormData(form);
    
    switch(stepNumber) {
        case 1:
            resumeData.personal = Object.fromEntries(formData);
            break;
        case 2:
            resumeData.summary = formData.get('summary');
            break;
        case 3:
            resumeData.skills = {
                technical: formData.get('technicalSkills'),
                soft: formData.get('softSkills')
            };
            break;
        case 4:
            resumeData.education = collectArrayData('education');
            break;
        case 5:
            resumeData.experience = collectArrayData('experience');
            break;
        case 6:
            resumeData.projects = collectArrayData('projects');
            break;
        case 7:
            resumeData.additional = Object.fromEntries(formData);
            break;
    }
}

function collectArrayData(type) {
    const entries = [];
    const forms = document.querySelectorAll(`.${type}-entry`);
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea');
        const entry = {};
        
        inputs.forEach(input => {
            const fieldName = input.name.replace('[]', '');
            entry[fieldName] = input.value;
        });
        
        // Only add if at least one field is filled
        if (Object.values(entry).some(value => value.trim() !== '')) {
            entries.push(entry);
        }
    });
    
    return entries;
}

function loadSampleData() {
    // Load personal info
    const personalForm = document.getElementById('personal-form');
    if (personalForm) {
        personalForm.querySelector('[name="fullName"]').value = sampleData.personal.fullName;
        personalForm.querySelector('[name="email"]').value = sampleData.personal.email;
        personalForm.querySelector('[name="phone"]').value = sampleData.personal.phone;
        personalForm.querySelector('[name="address"]').value = sampleData.personal.address;
        personalForm.querySelector('[name="linkedin"]').value = sampleData.personal.linkedin;
        personalForm.querySelector('[name="portfolio"]').value = sampleData.personal.portfolio;
    }
    
    // Load summary
    const summaryForm = document.getElementById('summary-form');
    if (summaryForm) {
        summaryForm.querySelector('[name="summary"]').value = sampleData.summary;
    }
    
    // Load skills
    const skillsForm = document.getElementById('skills-form');
    if (skillsForm) {
        skillsForm.querySelector('[name="technicalSkills"]').value = sampleData.skills.technical;
        skillsForm.querySelector('[name="softSkills"]').value = sampleData.skills.soft;
    }
    
    // Load education
    const educationForm = document.getElementById('education-form');
    if (educationForm && sampleData.education.length > 0) {
        const edu = sampleData.education[0];
        educationForm.querySelector('[name="degree[]"]').value = edu.degree;
        educationForm.querySelector('[name="institution[]"]').value = edu.institution;
        educationForm.querySelector('[name="year[]"]').value = edu.year;
        educationForm.querySelector('[name="gpa[]"]').value = edu.gpa;
    }
    
    // Load experience
    const experienceForm = document.getElementById('experience-form');
    if (experienceForm && sampleData.experience.length > 0) {
        const exp = sampleData.experience[0];
        experienceForm.querySelector('[name="company[]"]').value = exp.company;
        experienceForm.querySelector('[name="position[]"]').value = exp.position;
        experienceForm.querySelector('[name="duration[]"]').value = exp.duration;
        experienceForm.querySelector('[name="description[]"]').value = exp.description;
    }
    
    // Load projects
    const projectsForm = document.getElementById('projects-form');
    if (projectsForm && sampleData.projects.length > 0) {
        const proj = sampleData.projects[0];
        projectsForm.querySelector('[name="projectName[]"]').value = proj.name;
        projectsForm.querySelector('[name="projectDuration[]"]').value = proj.duration;
        projectsForm.querySelector('[name="technologies[]"]').value = proj.technologies;
        projectsForm.querySelector('[name="projectDescription[]"]').value = proj.description;
    }
    
    // Load additional info
    const additionalForm = document.getElementById('additional-form');
    if (additionalForm) {
        additionalForm.querySelector('[name="certifications"]').value = sampleData.additional.certifications;
        additionalForm.querySelector('[name="languages"]').value = sampleData.additional.languages;
        additionalForm.querySelector('[name="achievements"]').value = sampleData.additional.achievements;
    }
}

// Dynamic Entry Management
function addEducationEntry() {
    const container = document.getElementById('education-entries');
    const entryCount = container.children.length + 1;
    
    const newEntry = document.createElement('div');
    newEntry.className = 'education-entry';
    newEntry.innerHTML = `
        <div class="entry-header">
            <h5>Education Entry ${entryCount}</h5>
            <button type="button" class="remove-entry" onclick="removeEntry(this)">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="row">
            <div class="col-md-6">
                <div class="mb-3">
                    <label class="form-label">Degree *</label>
                    <input type="text" class="form-control" name="degree[]" placeholder="e.g., Bachelor of Science in Computer Science" required>
                </div>
            </div>
            <div class="col-md-6">
                <div class="mb-3">
                    <label class="form-label">Institution *</label>
                    <input type="text" class="form-control" name="institution[]" placeholder="e.g., Stanford University" required>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-md-6">
                <div class="mb-3">
                    <label class="form-label">Year/Duration *</label>
                    <input type="text" class="form-control" name="year[]" placeholder="e.g., 2018-2022" required>
                </div>
            </div>
            <div class="col-md-6">
                <div class="mb-3">
                    <label class="form-label">GPA (Optional)</label>
                    <input type="text" class="form-control" name="gpa[]" placeholder="e.g., 3.8/4.0">
                </div>
            </div>
        </div>
    `;
    
    container.appendChild(newEntry);
    showToast('Education entry added successfully', 'success');
}

function addExperienceEntry() {
    const container = document.getElementById('experience-entries');
    const entryCount = container.children.length + 1;
    
    const newEntry = document.createElement('div');
    newEntry.className = 'experience-entry';
    newEntry.innerHTML = `
        <div class="entry-header">
            <h5>Work Experience ${entryCount}</h5>
            <button type="button" class="remove-entry" onclick="removeEntry(this)">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="row">
            <div class="col-md-6">
                <div class="mb-3">
                    <label class="form-label">Company Name *</label>
                    <input type="text" class="form-control" name="company[]" placeholder="e.g., TechCorp Solutions" required>
                </div>
            </div>
            <div class="col-md-6">
                <div class="mb-3">
                    <label class="form-label">Position/Title *</label>
                    <input type="text" class="form-control" name="position[]" placeholder="e.g., Senior Software Developer" required>
                </div>
            </div>
        </div>
        <div class="mb-3">
            <label class="form-label">Duration *</label>
            <input type="text" class="form-control" name="duration[]" placeholder="e.g., Jan 2023 - Present" required>
        </div>
        <div class="ai-section">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <label class="form-label mb-0">Job Description *</label>
                <button type="button" class="btn btn-ai-enhance" onclick="enhanceContent('experience')">
                    <i class="fas fa-magic me-2"></i>Enhance with AI
                </button>
            </div>
            <textarea class="form-control" name="description[]" rows="4" placeholder="Describe your key responsibilities and achievements..." required></textarea>
        </div>
    `;
    
    container.appendChild(newEntry);
    showToast('Experience entry added successfully', 'success');
}

function addProjectEntry() {
    const container = document.getElementById('project-entries');
    const entryCount = container.children.length + 1;
    
    const newEntry = document.createElement('div');
    newEntry.className = 'project-entry';
    newEntry.innerHTML = `
        <div class="entry-header">
            <h5>Project ${entryCount}</h5>
            <button type="button" class="remove-entry" onclick="removeEntry(this)">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="row">
            <div class="col-md-8">
                <div class="mb-3">
                    <label class="form-label">Project Name</label>
                    <input type="text" class="form-control" name="projectName[]" placeholder="e.g., E-commerce Platform">
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label class="form-label">Duration</label>
                    <input type="text" class="form-control" name="projectDuration[]" placeholder="e.g., 6 months">
                </div>
            </div>
        </div>
        <div class="mb-3">
            <label class="form-label">Technologies Used</label>
            <input type="text" class="form-control" name="technologies[]" placeholder="e.g., React, Node.js, MongoDB, AWS">
        </div>
        <div class="mb-3">
            <label class="form-label">Project Description</label>
            <textarea class="form-control" name="projectDescription[]" rows="3" placeholder="Describe the project, your role, and key achievements..."></textarea>
        </div>
    `;
    
    container.appendChild(newEntry);
    showToast('Project entry added successfully', 'success');
}

function removeEntry(button) {
    const entry = button.closest('.education-entry, .experience-entry, .project-entry');
    entry.remove();
    showToast('Entry removed successfully', 'success');
}

// AI Enhancement Functions
function enhanceContent(type) {
    let originalText = '';
    let targetElement = null;
    
    // Find the textarea in the current context
    if (type === 'experience') {
        // For experience, find the nearest textarea in the same entry
        const button = event.target.closest('button');
        targetElement = button.closest('.ai-section').querySelector('textarea');
    } else {
        // For other types, find the textarea in the current step
        targetElement = document.querySelector(`#step-${currentStep} textarea[name*="${type}"]`);
        if (!targetElement) {
            targetElement = document.querySelector(`#step-${currentStep} textarea`);
        }
    }
    
    if (!targetElement) {
        showToast('Could not find content to enhance', 'warning');
        return;
    }
    
    originalText = targetElement.value || aiEnhancements[type]?.original || 'No content to enhance';
    currentEnhancementTarget = targetElement;
    
    // Show enhancement modal
    const modal = new bootstrap.Modal(document.getElementById('enhancementModal'));
    document.querySelector('.original-content').textContent = originalText;
    document.querySelector('.enhanced-content').textContent = aiEnhancements[type]?.enhanced || 'Enhanced version would appear here';
    
    modal.show();
}

function enhancePreviewSection(section) {
    currentEnhancementTarget = section;
    
    const modal = new bootstrap.Modal(document.getElementById('enhancementModal'));
    document.querySelector('.original-content').textContent = aiEnhancements[section]?.original || 'Original content';
    document.querySelector('.enhanced-content').textContent = aiEnhancements[section]?.enhanced || 'Enhanced content';
    
    modal.show();
}

function applyEnhancement() {
    const enhancedText = document.querySelector('.enhanced-content').textContent;
    
    if (currentEnhancementTarget && typeof currentEnhancementTarget === 'object') {
        // It's a DOM element
        currentEnhancementTarget.value = enhancedText;
        currentEnhancementTarget.classList.add('is-valid');
    } else if (typeof currentEnhancementTarget === 'string') {
        // It's a section name for preview enhancement
        updateResumePreviewSection(currentEnhancementTarget, enhancedText);
    }
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('enhancementModal'));
    modal.hide();
    
    showToast('Content enhanced successfully!', 'success');
    currentEnhancementTarget = null;
}

function updateResumePreviewSection(section, content) {
    const resumePaper = document.getElementById('resume-paper');
    if (!resumePaper) return;
    
    const sectionElement = resumePaper.querySelector(`[data-section="${section}"]`);
    if (sectionElement) {
        sectionElement.innerHTML = content.replace(/\n/g, '<br>');
    }
}

// Resume Generation and Preview
function submitForm() {
    // Validate final step
    if (!validateCurrentStep()) {
        return;
    }
    
    // Save final step data
    saveStepData(currentStep);
    
    // Generate resume preview
    generateResumePreview();
    
    // Show success message
    showToast('Resume created successfully!', 'success');
    
    // Navigate to preview
    setTimeout(() => {
        showPage('preview-page');
    }, 1500);
}

function generateResumePreview() {
    const resumePaper = document.getElementById('resume-paper');
    
    // Collect all form data
    for (let i = 1; i <= totalSteps; i++) {
        saveStepData(i);
    }
    
    const html = `
        <div class="resume-header">
            <div class="resume-name">${resumeData.personal?.fullName || 'Your Name'}</div>
            <div class="resume-contact">
                ${resumeData.personal?.email ? `<span><i class="fas fa-envelope"></i> ${resumeData.personal.email}</span>` : ''}
                ${resumeData.personal?.phone ? `<span><i class="fas fa-phone"></i> ${resumeData.personal.phone}</span>` : ''}
                ${resumeData.personal?.address ? `<span><i class="fas fa-map-marker-alt"></i> ${resumeData.personal.address}</span>` : ''}
                ${resumeData.personal?.linkedin ? `<span><i class="fab fa-linkedin"></i> LinkedIn</span>` : ''}
                ${resumeData.personal?.portfolio ? `<span><i class="fas fa-globe"></i> Portfolio</span>` : ''}
            </div>
        </div>
        
        ${resumeData.summary ? `
        <div class="resume-section" data-section="summary">
            <div class="resume-section-title">Professional Summary</div>
            <div class="resume-summary">${resumeData.summary}</div>
        </div>
        ` : ''}
        
        ${resumeData.skills?.technical ? `
        <div class="resume-section" data-section="skills">
            <div class="resume-section-title">Skills</div>
            <div class="resume-skills">
                <div class="skill-category">
                    <strong>Technical Skills:</strong> ${resumeData.skills.technical}
                </div>
                ${resumeData.skills.soft ? `<div class="skill-category"><strong>Soft Skills:</strong> ${resumeData.skills.soft}</div>` : ''}
            </div>
        </div>
        ` : ''}
        
        ${resumeData.experience?.length ? `
        <div class="resume-section" data-section="experience">
            <div class="resume-section-title">Professional Experience</div>
            ${resumeData.experience.map(exp => `
                <div class="resume-entry">
                    <div class="entry-title">${exp.position || ''}</div>
                    <div class="entry-company">${exp.company || ''}</div>
                    <div class="entry-date">${exp.duration || ''}</div>
                    <div class="entry-description">${(exp.description || '').replace(/\n/g, '<br>')}</div>
                </div>
            `).join('')}
        </div>
        ` : ''}
        
        ${resumeData.projects?.length ? `
        <div class="resume-section">
            <div class="resume-section-title">Projects</div>
            ${resumeData.projects.filter(proj => proj.projectName).map(proj => `
                <div class="resume-entry">
                    <div class="entry-title">${proj.projectName}</div>
                    <div class="entry-company">${proj.technologies || ''}</div>
                    <div class="entry-date">${proj.projectDuration || ''}</div>
                    <div class="entry-description">${(proj.projectDescription || '').replace(/\n/g, '<br>')}</div>
                </div>
            `).join('')}
        </div>
        ` : ''}
        
        ${resumeData.education?.length ? `
        <div class="resume-section">
            <div class="resume-section-title">Education</div>
            ${resumeData.education.map(edu => `
                <div class="resume-entry">
                    <div class="entry-title">${edu.degree || ''}</div>
                    <div class="entry-company">${edu.institution || ''}</div>
                    <div class="entry-date">${edu.year || ''}</div>
                    ${edu.gpa ? `<div class="entry-description">GPA: ${edu.gpa}</div>` : ''}
                </div>
            `).join('')}
        </div>
        ` : ''}
        
        ${resumeData.additional?.certifications || resumeData.additional?.languages || resumeData.additional?.achievements ? `
        <div class="resume-section">
            <div class="resume-section-title">Additional Information</div>
            ${resumeData.additional.certifications ? `
                <div class="resume-entry">
                    <div class="entry-title">Certifications</div>
                    <div class="entry-description">${resumeData.additional.certifications}</div>
                </div>
            ` : ''}
            ${resumeData.additional.languages ? `
                <div class="resume-entry">
                    <div class="entry-title">Languages</div>
                    <div class="entry-description">${resumeData.additional.languages}</div>
                </div>
            ` : ''}
            ${resumeData.additional.achievements ? `
                <div class="resume-entry">
                    <div class="entry-title">Achievements & Awards</div>
                    <div class="entry-description">${resumeData.additional.achievements}</div>
                </div>
            ` : ''}
        </div>
        ` : ''}
    `;
    
    resumePaper.innerHTML = html;
}

// Preview Page Functions
function downloadPDF() {
    showToast('PDF download would start here. This is a demo version.', 'info');
    
    // In a real application, you would use a library like jsPDF or html2pdf
    // For demo purposes, we'll simulate the download
    const button = event.target;
    button.classList.add('btn-loading');
    button.textContent = 'Generating PDF...';
    
    setTimeout(() => {
        button.classList.remove('btn-loading');
        button.innerHTML = '<i class="fas fa-download me-2"></i>Download PDF';
        showToast('PDF generated successfully! (Demo)', 'success');
    }, 2000);
}

function editResume() {
    showPage('form-page');
    showToast('Returned to edit mode. Your data has been preserved.', 'info');
}

function shareResume() {
    // Simulate sharing functionality
    const shareUrl = 'https://resume-builder.demo/resume/12345';
    
    if (navigator.share) {
        navigator.share({
            title: 'My Professional Resume',
            text: 'Check out my professional resume created with AI Resume Builder',
            url: shareUrl
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareUrl).then(() => {
            showToast('Share link copied to clipboard!', 'success');
        });
    }
}

// Utility Functions
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    const toastId = 'toast-' + Date.now();
    
    const toastHTML = `
        <div id="${toastId}" class="toast" role="alert" aria-live="assertive" aria-atomic="true" data-bs-delay="4000">
            <div class="toast-header">
                <strong class="me-auto">
                    <i class="fas fa-${getToastIcon(type)} me-2"></i>
                    ${getToastTitle(type)}
                </strong>
                <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
            <div class="toast-body">
                ${message}
            </div>
        </div>
    `;
    
    toastContainer.insertAdjacentHTML('beforeend', toastHTML);
    
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    
    // Remove from DOM after hiding
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}

function getToastIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getToastTitle(type) {
    const titles = {
        success: 'Success',
        error: 'Error',
        warning: 'Warning',
        info: 'Information'
    };
    return titles[type] || 'Notification';
}

function initializeBootstrapComponents() {
    // Initialize any Bootstrap components that need manual initialization
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Sidebar step navigation
document.addEventListener('click', function(e) {
    if (e.target.closest('.step-item')) {
        const stepItem = e.target.closest('.step-item');
        const targetStep = parseInt(stepItem.getAttribute('data-step'));
        
        // Only allow navigation to completed steps or the next step
        if (targetStep < currentStep || targetStep === currentStep + 1) {
            // Validate current step if moving forward
            if (targetStep > currentStep && !validateCurrentStep()) {
                return;
            }
            
            // Save current step data
            saveStepData(currentStep);
            
            // Navigate to target step
            currentStep = targetStep;
            showStep(currentStep);
            updateStepProgress();
            updateNavigationButtons();
            updateSidebarSteps();
        }
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Only handle shortcuts when in form page
    if (document.getElementById('form-page').style.display === 'none') return;
    
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                if (currentStep > 1) previousStep();
                break;
            case 'ArrowRight':
                e.preventDefault();
                if (currentStep < totalSteps) nextStep();
                break;
            case 'Enter':
                e.preventDefault();
                if (currentStep === totalSteps) {
                    submitForm();
                } else {
                    nextStep();
                }
                break;
        }
    }
});