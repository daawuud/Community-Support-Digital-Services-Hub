create extension if not exists pgcrypto;

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  quote text not null,
  is_published boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  is_published boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  request_type text not null default 'Request support',
  full_name text not null,
  email text not null,
  phone text,
  service_type text not null,
  preferred_language text default 'English',
  preferred_contact_method text default 'email',
  preferred_appointment_date date,
  message text not null,
  status text not null default 'new',
  email_confirmation_prepared boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  service_category text not null,
  preferred_contact_method text not null default 'email',
  preferred_appointment_date date,
  preferred_time text,
  notes text,
  status text not null default 'new',
  email_confirmation_prepared boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.consultations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  consultation_topic text not null,
  preferred_contact_method text not null default 'email',
  preferred_appointment_date date,
  message text,
  status text not null default 'new',
  email_confirmation_prepared boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  resource_type text not null default 'External Link',
  description text,
  url text,
  is_published boolean not null default true,
  download_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text not null,
  tags text[] not null default '{}',
  excerpt text,
  content text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;
alter table public.service_requests enable row level security;
alter table public.appointments enable row level security;
alter table public.consultations enable row level security;
alter table public.contact_messages enable row level security;
alter table public.resources enable row level security;
alter table public.blog_posts enable row level security;
