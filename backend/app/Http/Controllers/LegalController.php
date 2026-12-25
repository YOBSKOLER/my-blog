<?php

namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;

class LegalController extends Controller
{
    private const DOCUMENTS = [
        'confidentialite' => [
            'title' => 'Politique de confidentialité',
            'intro' => 'Cette page explique, en termes simples, quelles données le Carnet utilise pour faire fonctionner le service.',
            'sections' => [
                ['title' => 'Données concernées', 'body' => 'Le Carnet peut traiter les informations fournies lors de la création d’un compte, comme le nom et l’adresse e-mail, ainsi que les contenus publiés, tels que les titres et textes des articles. Des données techniques nécessaires au fonctionnement et à la sécurisation du site peuvent également être traitées.'],
                ['title' => 'Utilisation', 'body' => 'Ces informations servent à fournir les fonctionnalités du site, gérer les comptes, afficher les contenus publiés et protéger le service contre les usages abusifs.'],
                ['title' => 'Durée et demandes', 'body' => 'Les durées de conservation, les modalités de suppression et les coordonnées pour exercer vos droits doivent être précisées par l’éditeur avant la mise en production.'],
            ],
        ],
        'conditions-generales' => [
            'title' => 'Conditions générales d’utilisation',
            'intro' => 'Les règles d’utilisation du Carnet sont en cours de formalisation. Cette version de travail ne remplace pas des conditions validées pour la mise en production.',
            'sections' => [
                ['title' => 'Utilisation du service', 'body' => 'En utilisant le site, vous vous engagez à fournir des informations exactes lorsque vous créez un compte, à préserver la confidentialité de vos identifiants et à respecter les droits des autres personnes.'],
                ['title' => 'Contenus publiés', 'body' => 'Vous restez responsable des contenus que vous publiez et devez disposer des droits nécessaires pour les partager. Ne publiez pas de contenu illégal, trompeur, menaçant ou portant atteinte aux droits d’autrui.'],
                ['title' => 'Disponibilité et évolution', 'body' => 'Le Carnet est un projet en évolution. Ses fonctionnalités et ses règles peuvent changer. Les conditions définitives devront préciser le fonctionnement du service, les responsabilités et les modalités de fermeture d’un compte.'],
            ],
        ],
        'conditions-pages' => [
            'title' => 'Conditions des pages de contenu',
            'intro' => 'Cette politique concerne les pages et articles publiés sur Le Carnet. Elle est à compléter selon les fonctionnalités éditoriales définitives du service.',
            'sections' => [
                ['title' => 'Publication', 'body' => 'Les contenus publiés doivent respecter la loi, les droits d’auteur, la vie privée et les règles de respect des personnes. Les auteurs doivent avoir le droit de publier les textes et médias qu’ils partagent.'],
                ['title' => 'Visibilité', 'body' => 'Les articles du site peuvent être accessibles publiquement. Ne publiez pas d’informations personnelles ou confidentielles que vous ne souhaitez pas rendre visibles.'],
                ['title' => 'Modération', 'body' => 'Les critères de signalement, de modération et de retrait des contenus devront être définis avant l’ouverture du service au public.'],
            ],
        ],
        'cookies' => [
            'title' => 'Politique relative aux cookies',
            'intro' => 'Cette page décrit le rôle des cookies et technologies similaires sur Le Carnet. Le détail dépendra de la configuration finale du site.',
            'sections' => [
                ['title' => 'Cookies nécessaires', 'body' => 'Le framework peut utiliser des cookies nécessaires au fonctionnement des sessions, à l’authentification et à la sécurité.'],
                ['title' => 'Mesure d’audience et publicité', 'body' => 'Aucun outil d’audience ou de publicité n’est documenté dans cette version du projet. Si de tels outils sont ajoutés, leur usage et les choix proposés devront être indiqués ici avant leur activation.'],
                ['title' => 'Gestion de vos choix', 'body' => 'Les modalités permettant de consulter ou modifier vos préférences de cookies doivent être ajoutées si des cookies non essentiels sont utilisés.'],
            ],
        ],
        'copyright' => [
            'title' => 'Politique de copyright',
            'intro' => 'Le Carnet respecte les droits d’auteur et demande à ses membres de faire de même.',
            'sections' => [
                ['title' => 'Vos contenus', 'body' => 'Vous devez détenir les droits ou autorisations nécessaires pour publier un texte, une image ou tout autre contenu. La publication ne transfère pas automatiquement vos droits à un tiers.'],
                ['title' => 'Contenu portant atteinte à des droits', 'body' => 'Si vous pensez qu’un contenu publié sur Le Carnet porte atteinte à vos droits, contactez l’éditeur en indiquant l’URL concernée, la nature du droit invoqué et un moyen de vous joindre. Les coordonnées de contact doivent être renseignées avant le lancement public.'],
                ['title' => 'Traitement des demandes', 'body' => 'Une procédure de réception, de vérification et de traitement des demandes de retrait reste à définir.'],
            ],
        ],
    ];

    public function show(string $document): View
    {
        abort_unless(isset(self::DOCUMENTS[$document]), 404);

        return view('legal.show', [
            'document' => self::DOCUMENTS[$document],
        ]);
    }
}
