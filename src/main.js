import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'


 // Mapeo de niveles a números
    const levelMapping = {
      'trainee': 65,
      'junior': 72,
      'semi-senior': 79,
      'senior': 85,
      'lead': 91,
      'architect': 96
    };

    // Variables globales
    let backSkills = [
      { name: 'React', level: 90 },
      { name: 'Node.js', level: 85 },
      { name: 'TypeScript', level: 88 },
      { name: 'MongoDB', level: 82 }
    ];

    // Función para cambiar de tab
    function switchTab(tabName) {
      // Ocultar todos los tabs
      document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
      });
      document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
      });
      
      // Mostrar el tab seleccionado
      document.getElementById(tabName + 'Tab').classList.add('active');
      
      // Activar el botón correspondiente
      const buttons = document.querySelectorAll('.tab-button');
      if (tabName === 'front') {
        buttons[0].classList.add('active');
      } else {
        buttons[1].classList.add('active');
      }
    }

    // Función para actualizar la carta frontal
    function updateCard() {
      const playerName = document.getElementById('playerName').value || 'Softtekian';
      document.getElementById('cardPlayerName').textContent = playerName;

      const position = document.getElementById('position').value || 'Developer';
      document.getElementById('cardPosition').textContent = position;

      const level = document.getElementById('level').value;
      document.getElementById('cardLevel').textContent = levelMapping[level] || '85';

      const experience = document.getElementById('experience').value || 'Programming';
      document.getElementById('cardExperience').textContent = experience;

      // Actualizar stats
      document.getElementById('statCoding').textContent = document.getElementById('coding').value;
      document.getElementById('statProblemSolving').textContent = document.getElementById('problemSolving').value;
      document.getElementById('statCommunication').textContent = document.getElementById('communication').value;
      document.getElementById('statLeadership').textContent = document.getElementById('leadership').value;
      document.getElementById('statCreativity').textContent = document.getElementById('creativity').value;
      document.getElementById('statTeamwork').textContent = document.getElementById('teamwork').value;
    }

    // Función para actualizar la carta trasera
    function updateBackCard() {
      const title = document.getElementById('backTitleInput').value || 'SKILLS PRINCIPALES';
      document.getElementById('backTitle').textContent = title;

      // Actualizar skills del reverso
      const skillsList = document.getElementById('backSkillsList');
      skillsList.innerHTML = '';
      
      backSkills.forEach(skill => {
        if (skill.name.trim() && skill.level) {
          const skillItem = document.createElement('div');
          skillItem.className = 'skill-item-back';
          skillItem.innerHTML = `
            <span class="skill-name">${skill.name}</span>
            <span class="skill-level">${skill.level}</span>
          `;
          skillsList.appendChild(skillItem);
        }
      });
    }

    // Función para actualizar valores de los sliders en el UI
    function updateSkillValues() {
      document.getElementById('codingValue').textContent = document.getElementById('coding').value;
      document.getElementById('problemSolvingValue').textContent = document.getElementById('problemSolving').value;
      document.getElementById('communicationValue').textContent = document.getElementById('communication').value;
      document.getElementById('leadershipValue').textContent = document.getElementById('leadership').value;
      document.getElementById('creativityValue').textContent = document.getElementById('creativity').value;
      document.getElementById('teamworkValue').textContent = document.getElementById('teamwork').value;
    }

    // Función para manejar la subida de la foto
    function handlePhotoUpload(event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
          const cardPhoto = document.getElementById('cardPhoto');
          cardPhoto.innerHTML = `<img src="${e.target.result}" alt="Foto del empleado">`;
        };
        reader.readAsDataURL(file);
      }
    }

    // Función para actualizar skills del reverso desde inputs
    function updateBackSkillsFromInputs() {
      const skillInputs = document.querySelectorAll('#backSkillsInputs .back-skill-input');
      backSkills = [];
      
      skillInputs.forEach(input => {
        const nameInput = input.querySelector('input[type="text"]');
        const levelInput = input.querySelector('input[type="number"]');
        
        if (nameInput.value.trim() && levelInput.value) {
          backSkills.push({
            name: nameInput.value.trim(),
            level: parseInt(levelInput.value)
          });
        }
      });
      
      updateBackCard();
    }

    // Función para agregar un nuevo skill al reverso
    function addBackSkill() {
      const skillsContainer = document.getElementById('backSkillsInputs');
      const newSkillDiv = document.createElement('div');
      newSkillDiv.className = 'back-skill-input';
      newSkillDiv.innerHTML = `
        <input type="text" placeholder="Nombre del skill" value="">
        <input type="number" min="1" max="99" placeholder="Nivel" value="">
        <button type="button" class="remove-skill-btn" onclick="removeBackSkill(this)">×</button>
      `;
      
      skillsContainer.appendChild(newSkillDiv);
      
      // Agregar event listeners a los nuevos inputs
      const inputs = newSkillDiv.querySelectorAll('input');
      inputs.forEach(input => {
        input.addEventListener('input', updateBackSkillsFromInputs);
      });
    }

    // Función para remover un skill del reverso
    function removeBackSkill(button) {
      const skillInput = button.parentElement;
      skillInput.remove();
      updateBackSkillsFromInputs();
    }

    // Event listeners una vez que el DOM esté cargado
    window.addEventListener('DOMContentLoaded', () => {
      // Inputs de texto y select del frontal
      document.getElementById('playerName').addEventListener('input', updateCard);
      document.getElementById('position').addEventListener('input', updateCard);
      document.getElementById('level').addEventListener('change', updateCard);
      document.getElementById('experience').addEventListener('input', updateCard);

      // Upload de imagen
      document.getElementById('photoInput').addEventListener('change', handlePhotoUpload);

      // Sliders del frontal
      const skillInputs = ['coding', 'problemSolving', 'communication', 'leadership', 'creativity', 'teamwork'];
      skillInputs.forEach(skill => {
        document.getElementById(skill).addEventListener('input', () => {
          updateSkillValues();
          updateCard();
        });
      });

      // Inputs del reverso
      document.getElementById('backTitleInput').addEventListener('input', updateBackCard);
      
      // Event listeners para los inputs del reverso que ya existen
      const existingBackInputs = document.querySelectorAll('#backSkillsInputs .back-skill-input input');
      existingBackInputs.forEach(input => {
        input.addEventListener('input', updateBackSkillsFromInputs);
      });

      // Inicialización inicial
      updateSkillValues();
      updateCard();
      updateBackCard();

      // Agregar evento de flip al hacer clic en la carta
      const cardElement = document.getElementById('card');
      if (cardElement) {
        cardElement.addEventListener('click', () => {
          cardElement.classList.toggle('flipped');
        });
      }
    });

    // Hacer funciones accesibles globalmente desde HTML
window.switchTab = switchTab;
window.addBackSkill = addBackSkill;
window.removeBackSkill = removeBackSkill;