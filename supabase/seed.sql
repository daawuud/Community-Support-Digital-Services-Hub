insert into public.testimonials (name, role, quote, is_published, display_order)
values
  (
    'Amina H.',
    'Community member',
    'The support was patient, clear, and respectful. I was able to complete an online application that I had been avoiding for weeks.',
    true,
    1
  ),
  (
    'Mohamed A.',
    'Small business owner',
    'They helped me organize my website content and understand the technology choices without making it confusing.',
    true,
    2
  ),
  (
    'Sarah M.',
    'Adult learner',
    'The tutoring and digital literacy sessions gave me more confidence using online services and preparing documents.',
    true,
    3
  );

insert into public.faqs (question, answer, is_published, display_order)
values
  (
    'What services do you provide?',
    'We provide community support, education and tutoring, translation and language assistance, document preparation, digital literacy, website development, and technology support.',
    true,
    1
  ),
  (
    'Who can request support?',
    'Individuals, families, newcomers, seniors, students, people with disabilities, community organizations, and small businesses can request support.',
    true,
    2
  ),
  (
    'Do you provide online services?',
    'Yes. Many services can be provided online, including form support, tutoring, technology help, content preparation, and website planning.',
    true,
    3
  ),
  (
    'What languages do you support?',
    'The platform is prepared for English, Somali, and Arabic support, with more language options possible as services grow.',
    true,
    4
  ),
  (
    'How do I book an appointment?',
    'Use the Request Support button to send an email with the service you need, your preferred time, and whether you want online or in-person support.',
    true,
    5
  ),
  (
    'How much do services cost?',
    'Some consultations may be free. Paid services depend on the type of support, time required, and project requirements.',
    true,
    6
  );

insert into public.resources (title, category, resource_type, description, url, is_published)
values
  (
    'Government Forms Support Guide',
    'Government Resources',
    'Download',
    'A starter checklist for preparing information before completing common forms.',
    '#',
    true
  ),
  (
    'Digital Literacy Starter Lessons',
    'Technology Learning Resources',
    'Download',
    'Beginner-friendly topics for online accounts, forms, email, and computer confidence.',
    '#',
    true
  );

insert into public.blog_posts (title, slug, category, tags, excerpt, content, is_featured, is_published)
values
  (
    'How to Prepare Before Requesting Form Support',
    'prepare-before-requesting-form-support',
    'Government Services',
    array['forms', 'documents', 'support'],
    'A simple checklist for gathering information before starting online or paper forms.',
    'Draft content placeholder for the knowledge hub.',
    true,
    true
  ),
  (
    'Digital Literacy Skills That Help Every Day',
    'digital-literacy-skills-that-help-every-day',
    'Digital Literacy',
    array['technology', 'learning'],
    'Small technology skills that make online services, email, and accounts easier to manage.',
    'Draft content placeholder for the knowledge hub.',
    true,
    true
  );
