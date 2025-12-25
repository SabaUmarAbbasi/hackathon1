import React, { useState } from 'react';
import clsx from 'clsx';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './PersonalizedContent.module.css';

const PersonalizedContent = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div className={styles.personalizedContainer}>
      <button
        className={clsx('button button--primary', styles.personalizedButton)}
        onClick={toggleVisibility}
        aria-expanded={isVisible}
        aria-controls="personalized-content"
      >
        <Translate id="personalized.content.button" description="Button label for personalized content">
          Personalized Content
        </Translate>
      </button>

      {isVisible && (
        <div id="personalized-content" className={styles.personalizedContent}>
          <div className={styles.personalizedCard}>
            <h3 className={styles.authorTitle}>
              <Translate id="author.name" description="Author name: Saba Umar Abbasi">
                Saba Umar Abbasi
              </Translate>
            </h3>
            <p className={styles.authorSubtitle}>
              <Translate id="author.title" description="Author title">
                Expert in AI and Robotics
              </Translate>
            </p>
            <p className={styles.personalizedIntro}>
              <Translate
                id="personalized.intro"
                description="Personalized introduction message"
                values={{ authorName: translate({id: 'author.name', message: 'Saba Umar Abbasi', description: 'Author name'}) }}
              >
                {'This AI-native textbook is a comprehensive guide to Physical AI and Humanoid Robotics topics created by {authorName}.'}
              </Translate>
            </p>
            <div className={styles.authorInfo}>
              <h4>
                <Translate id="personalized.aboutAuthor" description="About the author heading">
                  About the Author
                </Translate>
              </h4>
              <p>
                <Translate id="personalized.authorBio" description="Author biography">
                  Saba Umar Abbasi is a renowned expert in the field of Artificial Intelligence and Robotics, with extensive experience in developing AI-native educational content and innovative learning approaches for complex technical subjects.
                </Translate>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalizedContent;