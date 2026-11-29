import type { TAdvantagesList, TExperienceList } from '../lib'
import styles from './advantages-list.module.scss'

type TListItem = TAdvantagesList | TExperienceList;

type TAdvantagesListProps = {
    useList: () => TListItem[]
}

export const AdvantagesList = ({ useList }: TAdvantagesListProps) => {
    const items = useList();
    return(
        <ul className={styles.advList}>
            {
                items.map((item, index) => {
                    if ('icon' in item) {
                        const Icon = item.icon;
                        return (
                            <li
                                key={index}
                                className={`${styles.advItem} ${styles.advItemIcon}`}
                                style={{
                                    textAlign: 'center',
                                    fontSize: 'clamp(1rem, 1.2vw, 1.1rem)'
                                }}
                            >
                                <Icon size={42} strokeWidth={1.7} aria-hidden="true" />
                                {item.text}
                            </li>
                        )
                    }
                    return (
                        <li key={index} className={styles.advItem}>
                            <h3>
                                {item.label}
                            </h3>
                            {item.text}
                        </li>
                    )
                })
            }
        </ul>
    )
}