<script>
export default {
    data() {
        return {
            // showForm: false,
            // editingId : null //savoir si mode edition ou non
        }
    },

    props: {
        showForm: {
            type : Boolean,
            default : false
        },

         newPlat: 
         { 
            type: Object, required: true

          },

        editingId: {
             type: Number, default: null 
            }
    },

    emits: ["close", "updatePlats"],
    
    methods : {
         EditPlat(plat) {
    this.newPlat = { ...plat };
      this.editingId = plat.id;
      this.showForm = true;
  },

     async UpdatePlat() {
      const res = await fetch(`${this.apiUrl}/plat/${this.editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(this.newPlat),
      });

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

    }
}
</script>

<template>
     <!-- formulaire d'ajout -->
  <div class="modal">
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

</style>