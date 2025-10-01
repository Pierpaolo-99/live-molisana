
import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'
import Alert from './components/alert'

function App() {

  const list = ['React', 'Vite', 'ESlint', 'Prettier', 'Stylelint']

  return (
    <>
      <Header />

      <div className="container">
        <ul>
          {
            list.map((item, index) => (<li key={index}>{item}</li>))
          }
        </ul>
      </div>

      <Alert type="danger">
        <h3>Allerta!</h3>
        <p>This is an alert</p>
      </Alert>

      <Main />
      <Footer />
    </>
  )
}

export default App
