<script>
export default {
    data() {
        return {
            username: 'admin',
            password: 'azerty',
            errorMessage: ''
        };
    },
    methods: {
        handleLogin() {
            const validUsername = 'admin'
            const validPassword = 'azerty'

             if (this.username === validUsername && this.password === validPassword) {
                this.errorMessage = ''
                  const isAuthenticated = useState('isAuthenticated', () => false)
        isAuthenticated.value = true 
                this.$router.push('/dashboard')
            } else {
                this.errorMessage = 'Nom d\'utilisateur ou mot de passe incorrect'
            }
        }
    },

}

</script>

<template>
    <div class="body">
        <div class="login-main">
            <div class="login-container">
                <div class="login-wrapper">
                    <h1>Login</h1>
                    <p>Bienvenue,Veuillez vous connecter à votre compte</p>
                    <form @submit.prevent="handleLogin">
                        <div class="input-block">
                            <label for="">Nom</label>
                            <input type="text" name="username" id="username" v-model="username" required>
                        </div>
                        <div class="input-block">
                            <label for="">Mot de passe</label>
                            <input type="password" name="password" id="password" v-model="password" required>
                        </div>
                        <div v-if="errorMessage" class="error-message">
                            {{ errorMessage }}
                        </div>
                        <div class="login-btn">
                           <button type="submit">Connexion</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>



<style scoped>
    *{
        padding: 0;
        margin: 0;
        box-sizing: border-box;
        color: whitesmoke;
    }

    input:focus{
        outline: none;
    }

    a{
        text-decoration: none;
    }

    .body{
        width: 100%;
        height: 100vh;
        background: #08070c;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .login-main .login-container{
        position: relative;
        width: 600px;
        z-index: 0;
        transition: width ease 0.3s;
    }

    .login-main .login-container::before{
      content: '';
      position: absolute;
      left: -90px;
      bottom: -90px;
      width: 220px;
      height: 220px;
      background: url(public/img/2.png) no-repeat;
      background-size: contain;
      z-index: -1;
    }


    .login-main .login-container::after{
      content: '';
      position: absolute;
      right: -90px;
      top: -90px;
      width: 220px;
      height: 220px;
      background: url(public/img/1.png) no-repeat;
      background-size: contain;
      z-index: -1;
    }

    .login-wrapper{
        width: 100%;
        padding: 68px 90px;
        background: linear-gradient(
            122.62deg,
            rgba(196, 196, 196, 0,4)0%,
             rgba(196, 196, 196, 0)100%,
        );
        border: 1px solid #c4c4c4;
        backdrop-filter: blur(10px);
        border-radius: 20px;
    }

    .login-wrapper h1{
        font-size: 35px;
        font-weight: 600;
        line-height: 52px;
        text-transform: capitalize;
        margin-bottom: 15px;
    }

     .login-wrapper p{
        font-size: 17px;
        font-weight: 300;
        line-height: 25px;
        text-transform: capitalize;
    }

    form{
        margin-top: 50px;
    }

    .input-block{
        margin-bottom: 20px;
    }

     .input-block label{
        display: block;
        font-weight: 300;
        font-size: 14px;
        line-height: 22px;
        text-transform: capitalize;
        margin-bottom: 10px;
     }

    .input-block input{
        width: 100%;
        height: 55px;
        border: 1px solid #c4c4c4;
        border-radius: 10px;
        background: transparent;
        font-size: 15px;
        color: #fff;
        padding: 0 15px;
    }

    .login-btn button{
         margin: 40px 0 35px;
        width: 100%;
        height: 55px;
        display: flex;
        justify-content: center;
        align-items: center;
        background: #be687b;
        font-size: 20px;
        font-weight: 500;
        color: #fff;
        border-radius: 10px;
        text-transform: capitalize;
    }

    .error-message {
    color: #D61e33;
    font-size: 18px;
    margin-bottom: 20px;
    text-align: center;
}
</style>