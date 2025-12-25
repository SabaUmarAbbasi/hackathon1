import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './HomepageFeatures.module.css';
import Translate from '@docusaurus/Translate';

const FeatureList = [
  {
    title: (
      <Translate
        id="homepage.features.physicalAI.title"
        description="Title for the Physical AI & Humanoid Robotics feature">
        Physical AI & Humanoid Robotics
      </Translate>
    ),
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <Translate
        id="homepage.features.physicalAI.description"
        description="Description for the Physical AI & Humanoid Robotics feature">
        Comprehensive coverage of Physical AI principles and humanoid robotics
        with practical applications and real-world examples.
      </Translate>
    ),
  },
  {
    title: (
      <Translate
        id="homepage.features.aiNative.title"
        description="Title for the AI-Native Approach feature">
        AI-Native Approach
      </Translate>
    ),
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <Translate
        id="homepage.features.aiNative.description"
        description="Description for the AI-Native Approach feature">
        Built from the ground up with AI integration, featuring RAG-powered
        learning assistants and personalized content delivery.
      </Translate>
    ),
  },
  {
    title: (
      <Translate
        id="homepage.features.handsOn.title"
        description="Title for the Hands-On Learning feature">
        Hands-On Learning
      </Translate>
    ),
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <Translate
        id="homepage.features.handsOn.description"
        description="Description for the Hands-On Learning feature">
        Interactive modules with simulation environments, practical exercises,
        and capstone projects for comprehensive learning.
      </Translate>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}