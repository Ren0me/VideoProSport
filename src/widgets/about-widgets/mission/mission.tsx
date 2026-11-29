import { SpecularButton } from '@/src/shared/ui';
import styles from './mission.module.scss';
import { AdvantagesList } from '../advantages-list';
import { useGetAdvantegesList } from '../lib';

export const Mission = () => {
    return (
        <section className={styles.mission}>
            <div className={styles.missionWrapp}>
                <div className={styles.missionContent}>
                    <p className={styles.missionTitle}>
                        Наша задача
                    </p>
                    <div className={styles.missionTags}>
                        <h3 className={styles.missionTags_1}>
                            Сохраняем <span style={{color: '#f07f3a'}}>эмоции</span> <br />
                            большого <span style={{color: '#f07f3a'}}>спорта</span>
                        </h3>
                    </div>
                    <p className={styles.missionText}>
                        Мы организуем прямые трансляции, проводим<br />
                        профессиональную фото- и фидеосъёмку турниров<br />
                        по художественной гимнастике и другим видам спорта<br />
                        на международном уровне
                    </p>
                    <p className={styles.missionText}>
                        Благодаря опыту, современному оборудованию<br />
                        и слаженной работе команды,<br />
                        ВидеоПроСпорт (МедиаАрт) завоевала<br />
                        улыбки и позитивные отзывы от спортсменов и зрителей<br />
                    </p>
                </div>
                <div className={styles.missionsList}>
                    <AdvantagesList useList={useGetAdvantegesList}/>
                    <div className={styles.missionListWorld} style={{maxWidth: '470px'}}>
                        <h3>
                            <span style={{color: '#f07f3a'}}>Международный</span><br />
                            уровень
                        </h3>
                        <p>
                            За годы работы мы провели съёмки
                            и трансляции в разных странах Европы,
                            получив статус <span style={{color: '#f07f3a'}}>международной компании</span>
                        </p>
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
                </div>
            </div>
        </section>
    )
}