import React from 'react'
import PageTemplate from '../../components/PageTemplate'
import Carte from '../../components/Carte'
import '../../App.css'

// Ce composant crée la PAGE A
function PagesA() {
    // On définit toutes les cartes qu'on veut afficher
    // Chaque carte est un tableau contenant 3 formes
    const cartes = [
        // CARTE 1 : 3 formes orange (carré, cercle, triangle)
        [
            { type: 'carre', couleur: 'orange', taille: '100px' },
            { type: 'cercle', couleur: 'orange', taille: '100px' },
            { type: 'triangle', couleur: 'orange', taille: '100px' }
        ],
        // CARTE 2 : 2 formes vertes + 1 triangle rouge
        [
            { type: 'carre', couleur: 'vert', taille: '100px' },
            { type: 'cercle', couleur: 'vert', taille: '100px' },
            { type: 'triangle', couleur: 'rouge', taille: '100px' }
        ],
        // CARTE 3 : 2 triangles orange + 1 cercle orange avec un cercle bleu dedans
        [
            { type: 'triangle', couleur: 'orange', taille: '100px' },
            { type: 'cercle', couleur: 'orange', taille: '100px', formeInterieure: { type: 'cercle', couleur: 'bleu' } },
            { type: 'triangle', couleur: 'orange', taille: '100px' }
        ],
        // CARTE 4 : 3 formes avec des formes intérieures
        [
            { type: 'carre', couleur: 'vert', taille: '100px', formeInterieure: { type: 'cercle', couleur: 'orange' } },
            { type: 'cercle', couleur: 'orange', taille: '100px', formeInterieure: { type: 'carre', couleur: 'orange' } },
            { type: 'triangle', couleur: 'orange', taille: '100px', formeInterieure: { type: 'cercle', couleur: 'rouge' } }
        ]
    ]

    return (
        // On utilise PageTemplate pour la structure de la page
        <PageTemplate title="Page A" description="Cartes avec formes géométriques">
            <div className="cartes-container">
                {/* On parcourt toutes les cartes et on les affiche */}
                {cartes.map((formes, index) => (
                    <Carte key={index} formes={formes} />
                ))}
            </div>
        </PageTemplate>
    )
}

export default PagesA