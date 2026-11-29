export type TExperienceList = {
    label: string;
    text: string;
}

export const useGetExperienceList = () => {
    return [
        {
            label: '15+',
            text: 'Лет опыта'
        },
        {
            label: '100+',
            text: 'Турниров'
        },
        {
            label: '25',
            text: 'Стран и городов'
        },
        {
            label: '70+',
            text: 'Трансляций'
        }
    ]
}