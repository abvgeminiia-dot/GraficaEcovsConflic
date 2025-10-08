import { useState, useEffect  } from 'react'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Route, Switch  } from "react-router-dom";
import ConflictChart from "./ConflictChart"

function App() {

  
  return (
    <div className="container">
    <Router>
     <Switch>
        <Route exact path="/">
          <ConflictChart />
        </Route>
     </Switch>
     </Router>
    </div>
  )
}

export default App
