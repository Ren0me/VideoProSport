import {
  Gem,
  UserGroup,
  StarCheck,
  Handshake,
  type LucideIcon
} from "lucide-react";

export type TAdvantagesList = {
    icon: LucideIcon;
    text: string;
}

export const useGetAdvantegesList = () => {
    return [
        {
            icon: Gem,
            text: 'Профессиональное оборудование'
        },
        {
            icon: UserGroup,
            text: 'Команда специалистов'
        },
        {
            icon: StarCheck,
            text: 'Высокое качество'
        },
        {
            icon: Handshake,
            text: 'Индивидуальный подход'
        },
    ]
}