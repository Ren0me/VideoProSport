import { SpecularButton } from '@/src/shared/ui';
import { AdvantagesList } from '../advantages-list';
import { useGetExperienceList } from '../lib';

import styles from './company.module.scss';

export const Company = () => {
    return (
        <section className={styles.company}>
            <div className={styles.companyWrapp}>
                <div className={styles.companyContent}>
                    <p className={styles.companyTitle}>
                        О компании
                    </p>
                    <div className={styles.companyTags}>
                        <h3 className={styles.companyTags_1}>О спорте</h3>
                        <h3 className={styles.companyTags_2}>О моментах</h3>
                        <h3 className={styles.companyTags_3}>О людях</h3>
                    </div>
                    <div className={styles.companyText}>
                        <span style={{color: '#f07f3a'}}>ВидеоПроСпорт (МедиаАрт)</span> - международная команда<br />
                        профессионалов, которая превращает<br />
                        спортивные события в яркие кадры<br />
                        и доступные трансляции<br />
                    </div>
                    <SpecularButton
                        size="lg"
                        radius={18}
                        tint="#26232e"
                        tintOpacity={0.4}
                        blur={20}
                        saturate={1.6}
                        textColor="#f5f5f5"
                        lineColor="#ffc9a3"
                        fillColor="#ffceab"
                        baseColor="#686868"
                        intensity={1}
                        idleIntensity={1}
                        shineSize={10}
                        shineFade={34}
                        thickness={0.5}
                        glow={1.5}
                        followMouse={true}
                        autoAnimate={true}
                        proximity={250}
                    />
                </div>
                <AdvantagesList useList={useGetExperienceList}/>
            </div>
        </section>
    )
}