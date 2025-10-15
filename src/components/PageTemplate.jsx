import React from 'react'

// Ce composant reçoit des "props" (propriétés) en paramètre
// Les props sont comme des arguments qu'on passe au composant
function PageTemplate({ title, description, children }) {
    

    return (
        <div>
            <h1>{title}</h1>
            <p>{description}</p>
            {/* children permet d'afficher du contenu supplémentaire */}
            {children}
        </div>
    )
}


export default PageTemplate

