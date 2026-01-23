import {Server} from "lucide-react";

interface ICardProps {
    title : string;
    value : string;
    className?: string;
}

export const Card = ({title , value , className = ''} : ICardProps) => {

    return(
        <div className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className}`}>
            <div className= 'p-6 flex flex-row items-center justify-between space-y-0 pb-2'>
                <div className='leading-none tracking-tight text-sm font-medium'>{title}</div>
                <Server className="h-4 w-4 text-green-500" />
            </div>
            <div className='flex items-center p-6 pt-0 '>
                <div className="text-2xl font-bold transition-all">{value}</div>
            </div>
        </div>
    )
}