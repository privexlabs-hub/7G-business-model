# Client Handover — 7G

**Document ID:** DOC-OPS-006  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager

---

## 1. Full Handover Package

- Source code repository (access transfer)
- Database schema
- API documentation
- Environment configuration template (.env.example — no real secrets)
- Deployment guide
- Setup instructions
- Testing documentation
- Technical architecture
- User manual
- Admin manual
- Infrastructure inventory
- Backup & restoration instructions
- Dependency inventory
- Model & dataset documentation (where applicable)
- Curriculum & training materials (for education projects)

## 2. Credential Handover

- Never transfer live credentials in unencrypted messages
- Secure credential rotation and handover procedure:
  1. Generate time-limited access for client
  2. Client rotates credentials on receipt
  3. 7G access revoked after confirmation
  4. Rotation logged

## 3. Exit & Migration Plan (managed hosting clients)

- Notice period per contract
- Data export in standard formats
- Infrastructure transfer to client account or new provider
- DNS handover
- Support window post-exit (per contract)

## 4. Assumptions Requiring Validation

- Handover package completeness per project type to be confirmed at kickoff
