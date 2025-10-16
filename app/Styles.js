import { StyleSheet } from 'react-native';

export default StyleSheet.create({

  //Containers

  container: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    fontFamily: 'poppins-regular',
  },

  //Banners

  banner_index: {
    margin: 0,
    padding: 0,
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '40%',
    backgroundImage: 'linear-gradient(to right, #3BD92C, #2FA22F)',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  banner: {
    width: '85%',
    height: '20%',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    top: 90,
  },

  //Titulos e Textos

  titulo: {
    fontSize: 40,
    fontWeight: 'bold',
    fontFamily: 'poppins-regular',
    color: '#3BD92C',
    marginBottom: 50,
  },

  titulo_index: {
    position: "absolute",
    bottom: 30,
    padding: 12,
    fontSize: 40,
    fontWeight: 'bold',
    fontFamily: 'poppins-regular',
    color: '#3BD92C',
    top: 500,
    left: 0,
  },

  Titulo_Empresa: {
    fontSize: 40,
    fontWeight: 'bold',
    fontFamily: 'poppins-regular',
    color: '#3BD92C',
    right: 120,
    top: 50,
  },

  Titulo_Empresa_Sub: {
    fontSize: 40,
    fontWeight: 'bold',
    fontFamily: 'poppins-regular',
    color: '#3BD92C',
    right: 90,
    top: 50,
  },

  subtitulo: {
    position: "absolute",
    bottom: 30,
    padding: 12,
    fontFamily: 'poppins-regular',
    fontSize: 24,
    left: 0,
    top: 550,
  },

  frase: {
    fontFamily: 'poppins-regular',
    fontSize: 18,
    position: "absolute",
    bottom: 30,
    padding: 12,
    color: '#000',
    left: 0,
  },

  titulo_secundario: {
    fontSize: 30,
    fontWeight: 'bold',
    fontFamily: 'poppins-regular',
    color: '#3BD92C',
    left: 30,
    top: 510,
    position: "absolute",
    bottom: 30,
    padding: 12,
  },

  //Imagens

  imagem_login: {
    width: 250,
    height: 250,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -50,
  },

  imagem_cadastro: {
    width: 150,
    height: 250,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -50,
  },

  imagem_inicio: {
    position: "absolute",
    bottom: 30,
    padding: 12,
    width: 260,
    height: 230,
    marginBottom: 100,
    justifyContent: 'center',
    alignItems: 'center',
    top: 200,
  },

  //Form

  input: {
    width: '80%',
    height: 50,
    borderColor: '#3BD92C',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
  },

  //Buttons

  botao: {
    width: '80%',
    backgroundColor: '#3BD92C',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  botaoSeta: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "black",
    borderRadius: 30,
    padding: 12,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  //Icone olho senha

  iconLogin: {
    padding: 5,
    position: 'absolute',
    right: '12%',
    top: '64.8%',
  },

  iconCadastro: {
    padding: 5,
    position: 'absolute',
    right: '12%',
    top: '68.5%',
  },

  //Link

  texto: {
    fontSize: 16,
    color: '#000',
    marginTop: 20,
  },


  link: {
    fontSize: 16,
    color: '#3BD92C',
    fontWeight: 'bold',
  },

  //Cards

  card: {
    top: 120,
    backgroundColor: "#3BD92C",
    width: 120,
    height: 100,
    borderRadius: 16,
    marginHorizontal: 8, // espaçamento entre os cards
    justifyContent: "center",
    alignItems: "center",
  },
  imagem_card: {
    width: 50,
    height: 50,
    marginBottom: 8,
    borderRadius: 25,
    borderColor: '#fff',
    borderWidth: 2,
  },
  texto_card: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },

  //Cards Sugestões

  card_sugestao: {
    backgroundColor: "#3BD92C",
    width: 180,
    height: 160,
    borderRadius: 16,
    marginHorizontal: 8, // espaçamento entre os cards
    top: 60,
  },

  imagem_card_sugestao: {
    width: '100%', 
    height: 118,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    marginBottom: 10,
  },

  texto_card_sugestao: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    textAlign: "left",
    left: 10,
  },

  //Navbar

  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 60,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },

});