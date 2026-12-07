
import uuid

from flask import request, abort

from ..models import db, table
from .. import repositories as r, services as s
from ..config.resources import RESOURCES
from ..utils.http import body, paging


def customer(resource, key=None):
    user = s.actor('CUSTOMER')
    profile = s.customer(user)
    cid = profile['customer_id']

    # CUSTOMER PROFILE
    if resource == 'profile':
        if key is not None:
            abort(404)

        if request.method == 'GET':
            return {
                k: profile[k]
                for k in (
                    'customer_name',
                    'contact_email',
                    'contact_mobile',
                    'alternate_mobile',
                    'business_name'
                )
            }

        if request.method != 'PATCH':
            abort(405)

        data = {
            k: v
            for k, v in body().items()
            if k in (
                'customer_name',
                'alternate_mobile',
                'business_name'
            )
        }

        if data:
            r.change('customer_profiles_t', cid, data)

        db.session.commit()
        return {'ok': True}

    # ALLOWED CUSTOMER RESOURCES
    if resource not in ('addresses', 'reviews', 'projects', 'enquiries'):
        abort(404)

    name = RESOURCES[resource][0]
    t = table(name)
    pk = list(t.primary_key.columns)[0]

    # GET CUSTOMER DATA
    if request.method == 'GET':
        if key is None:
            return r.rows(
                name,
                t.c.customer_id == cid,
                *s.active(name),
                **paging()
            )

        row = r.get_by_id(
            name,
            key,
            t.c.customer_id == cid,
            *s.active(name)
        )

        if not row:
            abort(404)

        return row

    # CREATE CUSTOMER ENQUIRY
    if resource == 'enquiries':

        if request.method != 'POST' or key is not None:
            abort(405)

        payload = body()

        message = str(payload.get('message') or '').strip()

        if not message:
            abort(400, 'Enquiry message is required')

        if len(message) > 5000:
            abort(400, 'Enquiry message cannot exceed 5000 characters')

        # Always use the authenticated customer's profile details.
        enquiry_data = {
            'enquiry_number': 'ENQ-' + uuid.uuid4().hex[:16],
            'customer_id': cid,
            'customer_name': profile['customer_name'],
            'mobile_number': s.mobile(profile['contact_mobile']),
            'email': (
                s.email(profile['contact_email'])
                if profile.get('contact_email')
                else None
            ),
            'enquiry_source': 'CUSTOMER_PORTAL',
            'enquiry_status': 'NEW',
            'created_by': user['user_id'],
            'message': message
        }

        # Optional enquiry fields accepted from the customer.
        optional_fields = (
            'service_id',
            'product_id',
            'enquiry_type',
            'customer_type',
            'property_type',
            'installation_address',
            'pincode',
            'required_capacity_kw',
            'monthly_electricity_bill',
            'estimated_budget'
        )

        for field in optional_fields:
            value = payload.get(field)

            if value is not None and value != '':
                enquiry_data[field] = value

        # Validate optional service and product IDs.
        for field in ('service_id', 'product_id'):
            if field in enquiry_data:
                try:
                    enquiry_data[field] = int(enquiry_data[field])
                    if enquiry_data[field] <= 0:
                        abort(400, f'Invalid {field}')
                except (TypeError, ValueError):
                    abort(400, f'Invalid {field}')

        row = r.create(name, enquiry_data)

        db.session.commit()

        return {
            'ok': True,
            'message': 'Enquiry submitted successfully',
            'enquiry_id': row['enquiry_id'],
            'reference': row['enquiry_number']
        }, 201

    # CUSTOMER ADDRESS AND REVIEW OPERATIONS
    if resource not in ('addresses', 'reviews'):
        abort(405)

    data = body() if request.method != 'DELETE' else {}

    data = {
        k: v
        for k, v in data.items()
        if k in (
            ('rating', 'review_title', 'review_text')
            if resource == 'reviews'
            else RESOURCES['addresses'][1].split()
        )
        and k != 'customer_id'
    }

    if resource == 'reviews':
        data.update(
            review_status='PENDING',
            admin_reply=None
        )

    if request.method == 'POST':
        r.create(name, dict(data, customer_id=cid))

    else:
        if not r.one(
            name,
            pk == key,
            t.c.customer_id == cid,
            *s.active(name)
        ):
            abort(404)

        r.change(
            name,
            key,
            {'deleted_at': s.now()}
            if request.method == 'DELETE'
            else data
        )

    db.session.commit()

    return {'ok': True}
