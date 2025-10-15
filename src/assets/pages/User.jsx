import React from 'react'
import PageTemplate from '../../components/PageTemplate'

function User() {
    const username = ['John Doe', 'Jane Doe', 'Jim Doe']
    const age = [20, 21, 22]
    const city = ['New York', 'Los Angeles', 'Chicago']

    return (
        <PageTemplate 
            title="Liste des Utilisateurs"
            description="Voici la liste de nos utilisateurs"
        >
            <div>
                <h2>Noms: {username.join(', ')}</h2>
                <h2>Âges: {age.join(', ')}</h2>
                <h2>Villes: {city.join(', ')}</h2>
            </div>
        </PageTemplate>
    )
}

export default User