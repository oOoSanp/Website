// HTML Form Handler
document.getElementById('htmlForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const userName = document.getElementById('userName').value;
    const userEmail = document.getElementById('userEmail').value;
    const userMessage = document.getElementById('userMessage').value;
    
    // Simple validation
    if (userName && userEmail && userMessage) {
        const outputEl = document.getElementById('formOutput');
        outputEl.textContent = `✓ Form submitted successfully! Thank you for your message, ${userName}.`;
        
        // Reset form
        setTimeout(() => {
            document.getElementById('htmlForm').reset();
            outputEl.textContent = '';
        }, 3000);
    }
});

// CSS Interactive Demo - Button Animation
document.querySelector('.btn-animate').addEventListener('click', function() {
    this.style.animation = 'pulse 0.6s ease-in-out';
    setTimeout(() => {
        this.style.animation = '';
    }, 600);
    
    alert('CSS animations and transitions in action!');
});

// JavaScript Calculator
document.getElementById('calcBtn').addEventListener('click', () => {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const resultEl = document.getElementById('calcResult');
    
    // Validation
    if (isNaN(num1) || isNaN(num2)) {
        resultEl.textContent = '⚠ Please enter valid numbers';
        resultEl.classList.remove('d-none');
        resultEl.className = 'mt-2 alert alert-warning d-none';
        return;
    }
    
    const sum = num1 + num2;
    resultEl.textContent = `✓ Sum: ${num1} + ${num2} = ${sum}`;
    resultEl.classList.remove('d-none');
    resultEl.className = 'mt-2 alert alert-success';
});

// Clear calculator results on input
document.getElementById('num1').addEventListener('focus', clearCalcResult);
document.getElementById('num2').addEventListener('focus', clearCalcResult);

function clearCalcResult() {
    document.getElementById('calcResult').classList.add('d-none');
}

// Todo List Implementation
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');

// Add new todo
addTodoBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

function addTodo() {
    const todoText = todoInput.value.trim();
    
    if (todoText === '') {
        alert('Please enter a task');
        return;
    }
    
    // Clear the sample item if it exists
    if (todoList.children.length === 1 && todoList.children[0].textContent.includes('Sample task')) {
        todoList.innerHTML = '';
    }
    
    // Create new todo item
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `
        <span class="todo-text">${escapeHtml(todoText)}</span>
        <div>
            <button class="btn btn-sm btn-success me-2 complete-btn">Complete</button>
            <button class="btn btn-sm btn-danger delete-btn">Delete</button>
        </div>
    `;
    
    // Complete button
    li.querySelector('.complete-btn').addEventListener('click', () => {
        li.classList.toggle('completed');
        const completeBtn = li.querySelector('.complete-btn');
        completeBtn.textContent = li.classList.contains('completed') ? 'Undo' : 'Complete';
        completeBtn.classList.toggle('btn-success');
        completeBtn.classList.toggle('btn-warning');
    });
    
    // Delete button
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.style.opacity = '0';
        li.style.transition = 'opacity 0.3s ease';
        setTimeout(() => li.remove(), 300);
    });
    
    todoList.appendChild(li);
    todoInput.value = '';
    todoInput.focus();
}

// Utility function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Smooth scrolling for navbar links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navbar link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add pulse animation keyframe
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
`;
document.head.appendChild(style);

// Initialize tooltips if Bootstrap version supports it
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded successfully!');
    console.log('This portfolio demonstrates:');
    console.log('- HTML: Semantic markup and form validation');
    console.log('- CSS: Flexbox, gradients, animations, and responsive design');
    console.log('- Bootstrap: Grid system, components, and modals');
    console.log('- JavaScript: DOM manipulation, event handling, and state management');
});
