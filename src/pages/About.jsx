import React from "react";

const About = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-green-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-yellow-300">Our Mission</span>
          </h1>
          <p className="text-xl md:text-2xl leading-relaxed opacity-90">
            Dedicated to creating lasting positive change through community empowerment,
            education, and sustainable development initiatives.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Founded in 2020 with a simple but powerful vision: to create a world where 
                every individual has access to opportunities that enable them to thrive. What 
                started as a small group of passionate volunteers has grown into a dynamic 
                organization touching thousands of lives.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our journey began in local communities, addressing basic needs like education 
                and healthcare. Today, we've expanded our reach globally, implementing 
                sustainable programs that create lasting change and empower communities to 
                become self-sufficient.
              </p>
            </div>
            <div className="bg-gradient-to-br from-teal-100 to-green-100 rounded-3xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-teal-700">5+ Years</h3>
                <p className="text-gray-600 mt-2">Of dedicated service</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-teal-600">Core Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These fundamental principles guide everything we do and shape our approach 
              to creating positive change in the world.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Compassion</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                We approach every situation with empathy and understanding, 
                ensuring that our actions are driven by genuine care for those we serve.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Integrity</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                We maintain the highest standards of honesty and transparency in all 
                our operations, building trust with communities and stakeholders.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Empowerment</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                We believe in building capacity within communities, providing tools 
                and knowledge that enable sustainable, long-term positive change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-yellow-300">Impact</span>
            </h2>
            <p className="text-xl opacity-90">
              Numbers that tell the story of positive change we've created together
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="bg-white bg-opacity-10 rounded-2xl p-8 backdrop-blur-sm">
              <div className="text-4xl md:text-5xl font-bold mb-2">10,000+</div>
              <div className="text-lg opacity-90">Lives Impacted</div>
            </div>
            <div className="bg-white bg-opacity-10 rounded-2xl p-8 backdrop-blur-sm">
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <div className="text-lg opacity-90">Communities Served</div>
            </div>
            <div className="bg-white bg-opacity-10 rounded-2xl p-8 backdrop-blur-sm">
              <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
              <div className="text-lg opacity-90">Active Volunteers</div>
            </div>
            <div className="bg-white bg-opacity-10 rounded-2xl p-8 backdrop-blur-sm">
              <div className="text-4xl md:text-5xl font-bold mb-2">25+</div>
              <div className="text-lg opacity-90">Programs Running</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our <span className="text-teal-600">Leadership</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate individuals dedicated to driving positive change and 
              empowering communities worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="text-center group">
              <div className="w-48 h-48 bg-gradient-to-br from-teal-400 to-green-400 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="text-white text-6xl font-bold">JD</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Jane Doe</h3>
              <p className="text-teal-600 font-semibold mb-4">Executive Director</p>
              <p className="text-gray-600 leading-relaxed">
                With over 15 years in non-profit leadership, Jane brings passion 
                and strategic vision to drive our mission forward.
              </p>
            </div>

            {/* Team Member 2 */}
            <div className="text-center group">
              <div className="w-48 h-48 bg-gradient-to-br from-green-400 to-yellow-400 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="text-white text-6xl font-bold">MS</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Mike Smith</h3>
              <p className="text-green-600 font-semibold mb-4">Programs Director</p>
              <p className="text-gray-600 leading-relaxed">
                Mike oversees all our community programs and ensures they deliver 
                measurable impact and sustainable outcomes.
              </p>
            </div>

            {/* Team Member 3 */}
            <div className="text-center group">
              <div className="w-48 h-48 bg-gradient-to-br from-yellow-400 to-teal-400 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="text-white text-6xl font-bold">AL</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Anna Lee</h3>
              <p className="text-yellow-600 font-semibold mb-4">Community Outreach</p>
              <p className="text-gray-600 leading-relaxed">
                Anna builds bridges between our organization and the communities 
                we serve, ensuring authentic partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-teal-50">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to <span className="text-teal-600">Join Us?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Whether you want to volunteer, donate, or partner with us, there are many 
            ways to be part of our mission to create positive change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/volunteer" className="bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
              Become a Volunteer
            </a>
            <button className="bg-transparent border-2 border-teal-600 hover:bg-teal-600 hover:text-white text-teal-600 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
