import React from 'react';

import PageHero from './PageHero';
import Team from './Team';


function AboutPage() {
    return (
        <div>
            <PageHero title="We pioneered discount broking in India" subtitle="Now we are breaking ground with technology." />
            <Team />
        </div>
    );
}

export default AboutPage;