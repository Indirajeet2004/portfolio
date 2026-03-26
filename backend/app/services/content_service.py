"""Content service — aggregate portfolio & static data."""

from app.models.profile import ProfileModel

def get_profile() -> ProfileModel:
    return ProfileModel(
        name="Indirajeet Narayan B",
        role="AI & Data Science Student",
        subtitle="Builder of Intelligent Interfaces",
        intro="AI & Data Science student crafting intelligent systems, interactive interfaces, and atmospheric digital experiences.",
        location="Thoothukudi, Tamil Nadu, India",
        email="indirajeetnarayan@gmail.com",
        phone="+91 9940890629",
        github="https://github.com",
        linkedin="https://linkedin.com",
    )
