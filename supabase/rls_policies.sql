drop policy if exists "Published testimonials are public" on public.testimonials;
create policy "Published testimonials are public"
  on public.testimonials
  for select
  using (is_published = true);

drop policy if exists "Authenticated users manage testimonials" on public.testimonials;
create policy "Authenticated users manage testimonials"
  on public.testimonials
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Published FAQs are public" on public.faqs;
create policy "Published FAQs are public"
  on public.faqs
  for select
  using (is_published = true);

drop policy if exists "Authenticated users manage FAQs" on public.faqs;
create policy "Authenticated users manage FAQs"
  on public.faqs
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Anyone can create service requests" on public.service_requests;
create policy "Anyone can create service requests"
  on public.service_requests
  for insert
  with check (true);

drop policy if exists "Authenticated users manage service requests" on public.service_requests;
create policy "Authenticated users manage service requests"
  on public.service_requests
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Anyone can create appointments" on public.appointments;
create policy "Anyone can create appointments"
  on public.appointments
  for insert
  with check (true);

drop policy if exists "Authenticated users manage appointments" on public.appointments;
create policy "Authenticated users manage appointments"
  on public.appointments
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Anyone can create consultations" on public.consultations;
create policy "Anyone can create consultations"
  on public.consultations
  for insert
  with check (true);

drop policy if exists "Authenticated users manage consultations" on public.consultations;
create policy "Authenticated users manage consultations"
  on public.consultations
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Anyone can create contact messages" on public.contact_messages;
create policy "Anyone can create contact messages"
  on public.contact_messages
  for insert
  with check (true);

drop policy if exists "Authenticated users manage contact messages" on public.contact_messages;
create policy "Authenticated users manage contact messages"
  on public.contact_messages
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Published resources are public" on public.resources;
create policy "Published resources are public"
  on public.resources
  for select
  using (is_published = true);

drop policy if exists "Authenticated users manage resources" on public.resources;
create policy "Authenticated users manage resources"
  on public.resources
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Published blog posts are public" on public.blog_posts;
create policy "Published blog posts are public"
  on public.blog_posts
  for select
  using (is_published = true);

drop policy if exists "Authenticated users manage blog posts" on public.blog_posts;
create policy "Authenticated users manage blog posts"
  on public.blog_posts
  for all
  to authenticated
  using (true)
  with check (true);
