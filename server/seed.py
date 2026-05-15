"""
BSG Seed Data Script
Run: python manage.py shell < seed.py
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'server.settings')
django.setup()

from django.contrib.auth.models import User
from apps.clients.models import Client
from apps.leads.models import Lead
from apps.staff.models import StaffMember
from apps.projects.models import Project, Milestone
from decimal import Decimal

print("Seeding BSG database...")

# Admin user
admin_user = User.objects.filter(username='admin').first()
if not admin_user:
    User.objects.create_superuser('admin', 'admin@bsg.co.ke', 'Admin1234!@#$', first_name='Julieta', last_name='Gichoro')
    print("Admin user created: admin / Admin1234!@#$ (Julieta Gichoro)")
else:
    admin_user.set_password('Admin1234!@#$')
    admin_user.first_name = 'Julieta'
    admin_user.last_name = 'Gichoro'
    admin_user.save()
    print("Admin user updated: admin / Admin1234!@#$ (Julieta Gichoro)")

# Staff
staff_data = [
    ('andrew.wahome', 'Eng. Andrew', 'Wahome', 'andrew.wahome@bsg.co.ke', 'senior_engineer', 'project_management'),
    ('edward.clyne', 'Edward', 'Clyne', 'edward.clyne@bsg.co.ke', 'engineer', 'electrical'),
    ('emmanuel.anyumba', 'Emmanuel', 'Anyumba', 'emmanuel.anyumba@bsg.co.ke', 'engineer', 'mechanical'),
    ('sharon.jebet', 'Sharon', 'Jebet', 'sharon.jebet@bsg.co.ke', 'engineer', 'general'),
]
created_staff = []
for username, fn, ln, email, role, spec in staff_data:
    user, _ = User.objects.get_or_create(username=username, defaults={
        'first_name': fn, 'last_name': ln, 'email': email
    })
    user.set_password('Staff@1234!') # Consistent staff password
    user.save()
    sm, _ = StaffMember.objects.update_or_create(user=user, defaults={'role': role, 'specialization': spec})
    created_staff.append(sm)
print(f"Created {len(created_staff)} staff members")

# Clients
clients_data = [
    ('Westlands Tower LLC', 'John Kamau', 'jkamau@westlands.co.ke', '+254700100001', 'Real Estate'),
    ('Gulf Data Systems', 'Ali Hassan', 'ali@gulfdata.ke', '+254700100002', 'Technology'),
    ('Nairobi Business Park', 'Sarah Waweru', 's.waweru@nbp.co.ke', '+254700100003', 'Real Estate'),
    ('Kenya Power & Lighting', 'Eng. Peter Njomo', 'p.njomo@kplc.co.ke', '+254700100004', 'Utilities'),
    ('Centum Developments', 'Mary Gitau', 'm.gitau@centum.co.ke', '+254700100005', 'Real Estate'),
]
created_clients = []
for cn, contact, email, phone, industry in clients_data:
    c, _ = Client.objects.get_or_create(email=email, defaults={
        'company_name': cn, 'contact_name': contact, 'phone': phone, 'industry': industry
    })
    created_clients.append(c)
print(f"Created {len(created_clients)} clients")

# Projects
projects_data = [
    ('Nairobi Heights Office Tower', 0, 'me_design', 'design', 65, False, Decimal('38000000')),
    ('Riverside Luxury Villas', 1, 'residential', 'commissioning', 88, True, Decimal('95000000')),
    ('Westgate Mall HVAC Overhaul', 2, 'me_design', 'planning', 20, False, Decimal('22000000')),
    ('KPLC Feasibility Study', 3, 'feasibility', 'completed', 100, False, Decimal('8000000')),
    ('Centum Office Park MEP', 4, 'me_design', 'design', 42, False, Decimal('55000000')),
]
for title, ci, stype, status, prog, risk, val in projects_data:
    p, created = Project.objects.get_or_create(title=title, defaults={
        'client': created_clients[ci],
        'service_type': stype,
        'status': status,
        'progress_percent': prog,
        'is_risk_flagged': risk,
        'contract_value': val,
    })
    if created:
        p.assigned_engineers.add(created_staff[0])
        Milestone.objects.create(project=p, title='Design Kickoff', is_completed=True)
        Milestone.objects.create(project=p, title='Schematic Review', is_completed=prog >= 50)
        Milestone.objects.create(project=p, title='Final Handover', is_completed=status == 'completed')
print("Projects and milestones created")

# Leads
Lead.objects.get_or_create(email='james.kariuki@devco.ke', defaults={
    'first_name': 'James', 'last_name': 'Kariuki',
    'company': 'DevCo Properties', 'service_interest': 'me_design',
    'project_brief': 'We need M&E design for a new 20-storey commercial tower in Upperhill.',
    'status': 'qualified', 'score': 87,
})
Lead.objects.get_or_create(email='amina.hassan@dataeast.ke', defaults={
    'first_name': 'Amina', 'last_name': 'Hassan',
    'company': 'Fairview Estate', 'service_interest': 'residential',
    'project_brief': 'Enquiry for full electrical and plumbing design for a new residential complex.',
    'status': 'contacted', 'score': 72,
})
print("Sample leads created")
print("\nSeed complete! Login: admin / Admin1234!@#$")
