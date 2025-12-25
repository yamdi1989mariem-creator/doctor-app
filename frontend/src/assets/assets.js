import appointment_img from "./42713551-doctor-woman-physician.jpg"
import header_img from "./docteur-féminin-22929877.webp"
import group_profiles from "./docteur.png"
import profile_pic from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import contact_image from "./heures-de-chirurgie-de-childrenâs-22034659.webp"
import about_image from "./images (1).jpeg"
import logo  from "./images (2).jpeg"
import dropdown_icon from "./images.jpeg"
import menu_icon from "./png-clipart-two-doctor-standing-physician-female-patient-medicine-doctor-service-people-thumbnail.png"
import cross_icon from "./studio-shot-of-young-happy-man-and-woman-doctor-smiling-avec-l-homme-pw8dbk.jpg"
import chats_icon from "./téléchargement (1).jpeg"
import verified_icon from "./téléchargement.jpeg"
import arrow_icon from "./42713551-doctor-woman-physician.jpg"
import info_icon from "./docteur.png"
import upload_icon from "./images.jpeg"
import stripe_logo from "./images (1).jpeg"
import razorpay_logo from "./images (2).jpeg"
import doc1 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc2 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc3 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc4 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc5 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc6 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc7 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc8 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc9 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc10 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc11 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc12 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc13 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc14 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import doc15 from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import Dermatologist from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import Gastroenterologist from "./images (1).jpeg"
import General_physician from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import Gynecologist from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import Neurologist from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"
import Pediartricians from "./Dr-Hassen-Ben-Jemaa-Tunisie-Esthetique-1.jpg"


export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo,
}

export const specialityData = [
    {
        speciality: 'General physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist

    },
    {
        speciality: 'Pediatricians',
        image: Pediartricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]

 export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Richard James',
        image: doc1,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 years',
        about: 'Dr.Davis has a strong commitment to delivering comprehensive medical care, for ',
        fees: 50,
        address: {
             line1: '17th Cross, Richmond',
             line2: 'Cercle, Ring Road, london'
        }
    },
    {
        _id: 'doc2',
        name: 'Dr. Emily larson',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 years',
        about: 'Dr.Davis has a strong commitment to delivering comprehensive medical care, for ',
        fees: 60,
        address: {
            line1: '27th cross, Richmond',
            line2: 'circle, Ring Road, London',
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Sarah Patel',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, for',
        fees: 30,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Cercle, Ring Road, London',
        }
    },
      {
        _id: 'doc4',
        name: 'Dr. Christopher lee',
        image: doc4,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, for',
        fees: 40,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Cercle, Ring Road, London',
        }
      },
      {
        _id: 'doc5',
        name: 'Dr. Jennifer Garcia',
        image: doc5,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, for',
        fees: 50,
        address: {
            line1: '57th cross, Richmond',
            line2: 'circle, Ring Road, London',
        }
      },
      {
        _id: 'doc6',
        name: 'Dr. Andrew Williams',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, for',
        fees: 50,
        address: {
            line1: '57th cross, Richmond',
            line2: 'circle, Ring Road, London',
        }
      },
      {
        _id: 'doc7',
        name: 'Dr. Christopher Davis',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, for',
        fees: 50,
        address:{
            line1: '17th cross, Richmond',
            line2: 'circle, Ring Road, London',
        }
      },
            {
        _id: 'doc8',
        name: 'Dr. Christopher Davis',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, for',
        fees: 50,
        address:{
            line1: '17th cross, Richmond',
            line2: 'circle, Ring Road, London',
        }
      }

 ]
