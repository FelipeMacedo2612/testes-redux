import { ReactNode } from 'react'
import {IconAdd, IconToday, IconeMail} from './Icon'

interface ButtonProps {
    onClick?: () => void
    type: string
    children?: ReactNode
    className?: string
}

export default function Button(props: ButtonProps) {

    function typeButton() {
        if(props.type === 'add') {
            return (
                <button 
                    onClick={props.onClick}
                    className={`mr-2 ${props.className}`}>{IconAdd}{props.children}
                </button>
            )
        } else if(props.type === 'today') {
            return (
                <button 
                    onClick={props.onClick}
                    className={`mr-2 ${props.className}`}>{IconToday}{props.children}
                </button>
            )
        } else if(props.type === 'mail') {
            return (
                <button 
                    onClick={props.onClick}
                    className={`mr-2 ${props.className}`}>{IconeMail}{props.children}
                </button>
            )
        }
    }

    return (
        <div>
            {typeButton()}
        </div>
    )
}