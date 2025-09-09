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
    }
  },

    emits: ["toggleForm"],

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
    this.newPlat = { ...plat };
      this.editingId = plat.id;
      this.showForm = true;
  },
  },

   mounted() {
    this.ListPlats();
  },
 }
</script>

<template>
      <div class="table">
    <div class="table_header">
      <p>recherche plat</p>
      <div>
        <input placeholder="plat" />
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
          <td>{{ p.disponibilite }}</td>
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
</template>

<style>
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

</style>