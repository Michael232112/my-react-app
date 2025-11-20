import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


const myelement = (
  <table>
    <tr>
      <th>Name</th>
      </tr>
      <tr>
        <td>Michael</td>
      </tr>
      <tr>
        <td>Gonzaga</td>
      </tr>
    
  </table>
);



createRoot(document.getElementById('midgonz')).render(

<StrictMode>
  <App />
</StrictMode>,
)

