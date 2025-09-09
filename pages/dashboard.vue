<!-- <script setup>
import { ref, onMounted } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import { useApi } from '~/composables/useApi'


// recupérer mon api depuis mon composable
const apiUrl = useApi();
console.log(apiUrl);

// state typé
const products = ref([])

// fonction pour retouner la liste des plats
async function ListPlats() {
  try {
    const res = await $fetch(`${apiUrl}/plats`, {
      method: 'GET'
    })
    products.value = res   // mise à jour de la ref
  } catch (error) {
    console.error('Erreur API:', error)
  } 
}

// cacher le formulaire
const showForm =  ref(false);

// données du formulaire
const form = ref({
  nomPlat: '',
  prixMenu: '',
  stockRestant: '',
  disponibilite: false
})

// fonction pour afficher/masquer
function toggleForm() {
  showForm.value = !showForm.value
}

// fonction pour ajouter des plats
async function AddPlats() {
    console.log("Données envoyées :", form.value)
   try {
    const res = await $fetch(`${apiUrl}/addplats`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json' 
      },
      body: form.value
    })
    console.log('Plat ajouté :', res)

    // Rafraîchir la liste
    await ListPlats()

    // Réinitialiser le formulaire
    form.value = { nomPlat: '', prixMenu: '', stockRestant: '', disponibilite: false }

    // Fermer le formulaire
    showForm.value = false
  } catch (error) {
    console.error('Erreur ajout plat:', error)
  }
};

// Si tu veux quand même charger dynamiquement plus tard
onMounted(() => {
  // console.log('Tableau statistique chargé')
    ListPlats()
})
</script> -->
<script>
import Swal from 'sweetalert2';

 export default {
  data() {
    return {
       apiUrl: useApi(),
      plats : [],
      newPlat :{
         nomPlat: "",
        prixMenu: "",
        stockRestant :"",
        disponibilite : false
      },
      showForm: false,
      editingId : null, //savoir si mode edition ou non
      searchTerm : "",
    }
  },
   
  methods: {
    // retourner la liste des réponses
    async ListPlats() {
      const res = await (
        await fetch(`${this.apiUrl}/plat`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })
      ).json();
       this.plats = res.plats;
    },

    async toggleForm() {
      this.showForm = !this.showForm;
    },

    // ajouter un plat
    async AddPlats() {
      const res = await (
        await fetch(`${this.apiUrl}/plat`, {
          method: "POST",
          headers: { "Content-Type": "application/json", },
          body: JSON.stringify(this.newPlat),
        })
      );

      if (res.ok) {
            Swal.fire({
            position: "center",
            icon: "success",
            title: "Plat ajouté avec succès",
            showConfirmButton: false,
            timer: 1500
          });

          this.ListPlats();
          this.toggleForm();

            //  réinitialiser le tableau
          this.newPlat = {
            nomPlat: "",
            prixMenu: "",
            stockRestant: "",
            disponibilite: false,
          };
      }

    },

    // renvoyer euro quand je crée un plat
      formatPrix(prixMenu) {
    if (prixMenu === null || prixMenu === undefined) return "";
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XOF",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(prixMenu);
  },

  // rechercher un plat
  async Search (searchTerm){
    // const term = searchTerm ? searchTerm.trim() : '';    
         const res = await (
        await fetch(`${this.apiUrl}/plat?nomPlat=${searchTerm}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })
      ).json();
      this.plats = res.plats;   
  },

    // supprimer un plat
  async DeletePlat(id) {

    Swal.fire({
  title: "Êtes-vous sûr?",
    text: "Vous ne pourrez pas revenir en arrière!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then(async (result) => {
  if (result.isConfirmed) {
     const res = await (
        await fetch(`${this.apiUrl}/plat/${id}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json", },
        })
      );

      if (res.ok) {
           const data = await res.json();
              Swal.fire({
      title: data.message,
      // text: "Your file has been deleted.",
      icon: "success"
    });
     this.ListPlats(); // recharge la liste
    }
  }
});

  },

  EditPlat(plat) {
    this.newPlat = plat;
      this.editingId = plat.id;
      this.showForm = true;
  },

     async UpdatePlat() {
      const res = await fetch(`${this.apiUrl}/plat/${this.editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(this.newPlat),
      });
          console.log("nas",res)

      if (res.ok) {
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Plat modifié avec succès",
          showConfirmButton: false,
          timer: 1500,
        });

        this.ListPlats();
        this.toggleForm();
        this.resetForm();
      }
    },

    // --- Réinitialiser le formulaire
    resetForm() {
      this.newPlat = {
        nomPlat: "",
        prixMenu: "",
        stockRestant: "",
        disponibilite: false,
      };
      this.editingId = null;
    },

    // logout
    logout() {
    const isAuthenticated = useState('isAuthenticated')
    isAuthenticated.value = false
    this.$router.push('/')
  }

  },

watch: {
  searchTerm(newVal) {
    if (newVal.length >= 0) { 
      this.Search(newVal);
    }
  }
},

   mounted() {
    this.ListPlats();
  },
 }
</script>
<template >
  <!-- <div class="card"> prime vue
    <DataTable :value="products" stripedRows  tableStyle="min-width: 50rem; min-height: 20rem">
      <Column field="nomPlat" header="Nom du plat"></Column>
      <Column field="prixMenu" header="Prix du menu"></Column>
      <Column field="stockRestant" header="Stock restant"></Column>
      <Column field="disponibilite" header="Disponibilité"></Column>
        <Column field="Actions" header="Actions">
          <template>
             <div class="button">
            <img src="public/img/editer.png" alt="Modifier">
            <img src="public/img/supprimer (1).png" alt="Supprimer">
          </div>
          </template>
        </Column>
    </DataTable>
  </div> -->

<button class="Btn">
  
  <div class="sign"><svg viewBox="0 0 512 512"><path d="M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"></path></svg></div>
  
  <div class="text" @click="logout">Déconnexion</div>
</button>

  <div class="table">
    <div class="table_header">
      <p>Recherche un plat</p>
      <div>
        <input type="text" placeholder="Rechercher un plat..." v-model="searchTerm"  />
        <!-- <button  class="search">search</button> -->
        <button class="add_new" @click="toggleForm">+ nouveau plat</button>
      </div>
    </div>
  </div>
  <div class="table_section">
    <table>
      <thead>
        <tr>
          <th>id</th>
          <th>Nom du plat</th>
          <th>Prix du menu</th>
          <th>Stock restant</th>
          <th>Disponibilité</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in plats" :key="p.id">
          <td>{{ p.id }}</td>
          <td>{{ p.nomPlat }}</td>
          <td>{{ formatPrix(p.prixMenu) }}</td>
          <td>{{ p.stockRestant }}</td>
          <td>{{ p.disponibilite == true ? "Disponible" : "Non Disponible" }}</td>
          <td>
            <button @click="EditPlat(p)">
              <i class="bi bi-pencil-square"></i>
            </button>
            <button @click="DeletePlat(p.id)">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- formulaire d'ajout -->
  <div v-if="showForm" class="modal">
    <div class="form-container">
      <!-- bouton croix -->
      <button class="icon-btn" @click="toggleForm">
        <i class="bi bi-x-circle"></i>
      </button>

      <h2>Ajouter un plat</h2>
      <form @submit.prevent="editingId ? UpdatePlat() : AddPlats()">
        <div class="form-group">
          <label for="nomPlat">Nom du plat</label>
          <input type="text" id="nomPlat" v-model="newPlat.nomPlat" required />
        </div>

        <div class="form-group">
          <label for="prixMenu">Prix du menu (€)</label>
          <input
            type="number"
            id="prixMenu"
            v-model.number="newPlat.prixMenu"
            required
            min="0"
          />
        </div>

        <div class="form-group">
          <label for="stockRestant">Stock restant</label>
          <input
            type="number"
            id="stockRestant"
            v-model="newPlat.stockRestant"
            required
          />
        </div>

        <div class="form-group checkbox">
          <label for="disponibilite">
            <input
              v-model="newPlat.disponibilite"
              type="checkbox"
              id="disponibilite"
            />
            Disponible
          </label>
        </div>

        <!-- <button type="submit" class="btn">Ajouter</button> -->

        <button type="submit" class="btn">
          {{ editingId ? "Modifier" : "Ajouter" }}
        </button>
      </form>
    </div>
  </div>
</template>

<style>
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css");
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

.table {
  width: 100%;
  margin-top: 25px;
}

.table_header {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: rgb(240, 240, 240);
}

button {
  outline: none;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  padding: 10px;
  margin-right: 10px;
  color: whitesmoke;
}

td button:nth-child(1) {
  background-color: #0298cf;
}

td button:nth-child(2) {
  background-color: #f80000;
}

.table_header p {
  font-size: 20px;
  color: #000;
}

.add_new {
  padding: 10px 20px;
  color: #fff;
  background-color: #0298cf;
  cursor: pointer;
}

.add_new:hover {
  background-color: #6ebedc;
}

.search{
padding: 10px 20px;
  color: #fff;
  background-color: #4CAF50; /* vert par défaut */
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.search:hover {
  background-color: #45a049; /* vert plus foncé au survol */
}

input {
  padding: 10px 20px;
  margin: 0 10px;
  outline: none;
  border: 1px solid #0298cf;
  border-radius: 6px;
  color: #0298cf;
}

::placeholder {
  color: #0298cf;
}

.table_section {
  height: 650px;
  overflow: auto;
}

table {
  width: 100%;
  table-layout: fixed;
  min-width: 1000px;
  border-collapse: collapse;
}

thead th {
  position: sticky;
  top: 0;
  background-color: #f6f9fc;
  color: #8493a5;
}

th,
td {
  border-bottom: 1px solid #ddd;
  padding: 10px 20px;
  text-align: center;
}

tr:hover td {
  color: #0298cf;
  cursor: pointer;
  background-color: #f6f9fc;
}

/* formulaire d'ajout */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}
.form-container {
  position: relative;
  max-width: 500px;
  width: 100%;
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  animation: fadeIn 0.2s ease-in-out;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

label {
  font-weight: 600;
  margin-bottom: 5px;
  color: #444;
}

input[type="text"],
input[type="number"] {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  transition: 0.2s;
}

input:focus {
  border-color: #007bff;
  box-shadow: 0 0 4px rgba(0, 123, 255, 0.4);
}

.checkbox {
  display: flex;
  align-items: center;
}

.checkbox label {
  font-weight: 500;
}

.btn {
  width: 100%;
  background: #007bff;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.2s;
}

.btn:hover {
  background: #0056b3;
}

.icon-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: transparent;
  border: none;
  font-size: 22px;
  cursor: pointer;
  color: #555;
}

.icon-btn:hover {
  color: #d9534f;
}

/* animation d’apparition */
@keyframes fadeIn {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* logout  */
/* From Uiverse.io by vinodjangid07 */ 
.Btn {
  margin: 15px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 45px;
  height: 45px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition-duration: .3s;
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.199);
  background-color: rgb(255, 65, 65);
}

/* plus sign */
.sign {
  width: 100%;
  transition-duration: .3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sign svg {
  width: 17px;
}

.sign svg path {
  fill: white;
}
/* text */
.text {
  position: absolute;
  right: 0%;
  width: 0%;
  opacity: 0;
  color: white;
  font-size: 1em;
  font-weight: 600;
  transition-duration: .3s;
}
/* hover effect on button width */
.Btn:hover {
  width: 125px;
  border-radius: 40px;
  transition-duration: .3s;
}

.Btn:hover .sign {
  width: 30%;
  transition-duration: .3s;
  padding-left: 20px;
}
/* hover effect button's text */
.Btn:hover .text {
  opacity: 1;
  width: 70%;
  transition-duration: .3s;
  padding-right: 10px;
}
/* button click effect*/
.Btn:active {
  transform: translate(2px ,2px);
}

/* .card {
  padding: 1.5rem;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.p-datatable {
  border-radius: 10px;
  overflow: hidden;
  font-family: "Inter", sans-serif;
  font-size: 14px;
}

.p-datatable table {
  border-collapse: collapse;
  width: 100%;
}

 .p-datatable thead th {
  background-color: #f9fafb;
  color: #374151;
  font-weight: 600;
  text-align: left;
  padding: 12px;
} 

 .p-datatable tbody td {
  padding: 12px;
  border-top: 1px solid #f0f0f0;
} 

.p-datatable tbody tr:hover {
  background-color: #f3f4f6;
  transition: background 0.2s ease-in-out;
} 


.card .button {
  display: flex;
} */
</style>
